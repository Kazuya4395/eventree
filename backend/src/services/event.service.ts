import { Injectable } from "@nestjs/common";
import { Prisma } from "@prisma/client";
import { PrismaService } from "../lib/prisma/prisma.service";

@Injectable()
export class EventService {
  constructor(private prisma: PrismaService) {}

  async findFirst(args: Prisma.EventFindFirstArgs) {
    return this.prisma.event.findFirst(args);
  }

  async findUnique(args: Prisma.EventFindUniqueArgs) {
    return this.prisma.event.findUnique(args);
  }

  async findMany(args: Prisma.EventFindManyArgs) {
    return this.prisma.event.findMany(args);
  }

  async count(args: Prisma.EventCountArgs) {
    return this.prisma.event.count(args);
  }

  async create(args: Prisma.EventCreateArgs) {
    return this.prisma.event.create(args);
  }

  async createMany(args: Prisma.EventCreateManyArgs) {
    return this.prisma.event.createMany(args);
  }

  async update(args: Prisma.EventUpdateArgs) {
    return this.prisma.event.update(args);
  }

  async upsert(args: Prisma.EventUpsertArgs) {
    return this.prisma.event.upsert(args);
  }

  async delete(args: Prisma.EventDeleteArgs) {
    return this.prisma.event.delete(args);
  }

  async deleteMany(args: Prisma.EventDeleteManyArgs) {
    return this.prisma.event.deleteMany(args);
  }

  async aggregate(args: Prisma.EventAggregateArgs) {
    return this.prisma.event.aggregate(args);
  }
}
