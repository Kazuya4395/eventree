import { Injectable } from "@nestjs/common";
import { Prisma } from "@prisma/client";
import { PrismaService } from "../lib/prisma/prisma.service";

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService) {}

  // User methods
  async findFirstUser(args: Prisma.UserFindFirstArgs) {
    return this.prisma.user.findFirst(args);
  }

  async findUniqueUser(args: Prisma.UserFindUniqueArgs) {
    return this.prisma.user.findUnique(args);
  }

  async findManyUsers(args: Prisma.UserFindManyArgs) {
    return this.prisma.user.findMany(args);
  }

  async createUser(args: Prisma.UserCreateArgs) {
    return this.prisma.user.create(args);
  }

  async updateUser(args: Prisma.UserUpdateArgs) {
    return this.prisma.user.update(args);
  }

  async deleteUser(args: Prisma.UserDeleteArgs) {
    return this.prisma.user.delete(args);
  }

  // UserAuth methods
  async findFirstUserAuth(args: Prisma.UserAuthFindFirstArgs) {
    return this.prisma.userAuth.findFirst(args);
  }

  async findUniqueUserAuth(args: Prisma.UserAuthFindUniqueArgs) {
    return this.prisma.userAuth.findUnique(args);
  }

  async createUserAuth(args: Prisma.UserAuthCreateArgs) {
    return this.prisma.userAuth.create(args);
  }

  async updateUserAuth(args: Prisma.UserAuthUpdateArgs) {
    return this.prisma.userAuth.update(args);
  }

  // UserDetail methods
  async findFirstUserDetail(args: Prisma.UserDetailFindFirstArgs) {
    return this.prisma.userDetail.findFirst(args);
  }

  async findUniqueUserDetail(args: Prisma.UserDetailFindUniqueArgs) {
    return this.prisma.userDetail.findUnique(args);
  }

  async createUserDetail(args: Prisma.UserDetailCreateArgs) {
    return this.prisma.userDetail.create(args);
  }

  async updateUserDetail(args: Prisma.UserDetailUpdateArgs) {
    return this.prisma.userDetail.update(args);
  }

  // Transaction support
  async executeTransaction<T>(
    callback: (tx: Prisma.TransactionClient) => Promise<T>
  ): Promise<T> {
    return this.prisma.$transaction(callback);
  }
}
