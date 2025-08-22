import {
  Resolver,
  Mutation,
  Query,
  Args,
  Context,
  ObjectType,
  Field,
} from "@nestjs/graphql";
import { UseGuards, UnauthorizedException, Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import { User } from "../@generated/prisma-nestjs-graphql/user/user.model";
import { FindFirstUserArgs } from "../@generated/prisma-nestjs-graphql/user/find-first-user.args";
import { AuthService } from "../services/auth.service";
import { JwtAuthGuard } from "../guards/jwt-auth.guard";

// Custom response types for auth operations
@ObjectType()
export class LoginResponse {
  @Field()
  accessToken: string;

  @Field()
  refreshToken: string;

  @Field(() => User)
  user: User;
}

// Instagram user data interface
interface InstagramUserData {
  id: string;
  username: string;
  account_type: string;
  media_count: number;
}

@Resolver(() => User)
export class AuthResolver {
  constructor(
    private authService: AuthService,
    private jwtService: JwtService,
    private configService: ConfigService
  ) {}

  @Mutation(() => LoginResponse)
  async instagramLogin(
    @Args("code") code: string,
    @Args("state", { nullable: true }) state?: string
  ): Promise<LoginResponse> {
    try {
      // Instagram OAuth token exchange
      const tokenResponse = await this.exchangeInstagramCode(code);
      const { access_token } = tokenResponse;

      // Get Instagram user info
      const instagramUser = await this.getInstagramUserInfo(access_token);

      // Find or create user
      const user = await this.findOrCreateUser(instagramUser, access_token);

      // Generate JWT tokens
      const tokens = await this.generateTokens(user.id);

      return {
        ...tokens,
        user: user as User,
      };
    } catch (error) {
      throw new UnauthorizedException("Instagram authentication failed");
    }
  }

  @Mutation(() => LoginResponse)
  async refreshToken(
    @Args("refreshToken") refreshToken: string
  ): Promise<LoginResponse> {
    try {
      const payload = this.jwtService.verify(refreshToken, {
        secret: this.configService.get("JWT_REFRESH_SECRET"),
      });

      const user = await this.authService.findUniqueUser({
        where: { id: payload.sub },
        include: {
          detail: true,
        },
      });

      if (!user) {
        throw new UnauthorizedException("User not found");
      }

      const tokens = await this.generateTokens(user.id);

      return {
        ...tokens,
        user: user as User,
      };
    } catch (error) {
      throw new UnauthorizedException("Invalid refresh token");
    }
  }

  @Mutation(() => Boolean)
  async logout(): Promise<boolean> {
    // Logout logic (add token to blacklist if needed)
    return true;
  }

  @Query(() => User, { nullable: true })
  @UseGuards(JwtAuthGuard)
  async me(@Context() context: any) {
    const userId = context.req.user.id;

    const user = await this.authService.findUniqueUser({
      where: { id: userId },
      include: {
        detail: true,
        auth: true,
      },
    });

    if (!user) {
      throw new UnauthorizedException("User not found");
    }

    return user as User;
  }

  @Query(() => User, { nullable: true })
  user(@Args() args: FindFirstUserArgs) {
    return this.authService.findFirstUser({
      ...args,
      include: {
        detail: true,
      },
    });
  }

  // Private helper methods (business logic moved from service)
  private async exchangeInstagramCode(code: string) {
    const clientId = this.configService.get("INSTAGRAM_CLIENT_ID");
    const clientSecret = this.configService.get("INSTAGRAM_CLIENT_SECRET");
    const redirectUri = this.configService.get("INSTAGRAM_REDIRECT_URI");

    const response = await fetch(
      "https://api.instagram.com/oauth/access_token",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          client_id: clientId,
          client_secret: clientSecret,
          grant_type: "authorization_code",
          redirect_uri: redirectUri,
          code,
        }),
      }
    );

    if (!response.ok) {
      throw new Error("Failed to exchange Instagram code");
    }

    return response.json();
  }

  private async getInstagramUserInfo(
    accessToken: string
  ): Promise<InstagramUserData> {
    const response = await fetch(
      `https://graph.instagram.com/me?fields=id,username,account_type,media_count&access_token=${accessToken}`
    );

    if (!response.ok) {
      throw new Error("Failed to get Instagram user info");
    }

    return response.json();
  }

  private async findOrCreateUser(
    instagramUser: InstagramUserData,
    accessToken: string
  ) {
    // Find user by Instagram ID
    let userAuth = await this.authService.findFirstUserAuth({
      where: { instagramId: instagramUser.id },
    });

    if (userAuth) {
      // Update existing user's token
      await this.authService.updateUserAuth({
        where: { id: userAuth.id },
        data: {
          instagramToken: accessToken,
          updatedAt: new Date(),
        },
      });

      // Get the user with details
      const user = await this.authService.findUniqueUser({
        where: { authId: userAuth.id },
        include: {
          detail: true,
        },
      });

      return user;
    }

    // Create new user with transaction
    const user = await this.authService.executeTransaction(async (tx) => {
      // Create UserDetail
      const userDetail = await tx.userDetail.create({
        data: {
          name: instagramUser.username,
          displayName: instagramUser.username,
          email: `${instagramUser.username}@instagram.local`, // Temporary email
        },
      });

      // Create UserAuth
      const userAuth = await tx.userAuth.create({
        data: {
          instagramId: instagramUser.id,
          instagramToken: accessToken,
        },
      });

      // Create User
      const newUser = await tx.user.create({
        data: {
          detailId: userDetail.id,
          authId: userAuth.id,
          status: "publish",
        },
        include: {
          detail: true,
        },
      });

      return newUser;
    });

    return user;
  }

  private async generateTokens(userId: number) {
    const payload = { sub: userId };

    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(payload, {
        secret: this.configService.get("JWT_SECRET"),
        expiresIn: this.configService.get("JWT_EXPIRES_IN", "7d"),
      }),
      this.jwtService.signAsync(payload, {
        secret: this.configService.get("JWT_REFRESH_SECRET"),
        expiresIn: this.configService.get("JWT_REFRESH_EXPIRES_IN", "30d"),
      }),
    ]);

    return { accessToken, refreshToken };
  }
}
