import { Controller, Post, Body, Res, HttpStatus } from "@nestjs/common";
import { Response } from "express";
import { AuthResolver } from "../resolvers/auth.resolver";

@Controller("auth")
export class AuthController {
  constructor(private authResolver: AuthResolver) {}

  @Post("instagram/callback")
  async instagramCallback(
    @Body() body: { code: string; state?: string },
    @Res() res: Response
  ) {
    try {
      const result = await this.authResolver.instagramLogin(
        body.code,
        body.state
      );

      return res.status(HttpStatus.OK).json({
        success: true,
        data: result,
      });
    } catch (error) {
      return res.status(HttpStatus.UNAUTHORIZED).json({
        success: false,
        error: {
          message: "Instagram authentication failed",
          details: error.message,
        },
      });
    }
  }
}
