import { UseGuards } from "@nestjs/common";
import { Args, Query, Resolver, Mutation, Context } from "@nestjs/graphql";
import { AggregateEvent } from "../@generated/prisma-nestjs-graphql/event/aggregate-event.output";
import { EventAggregateArgs } from "../@generated/prisma-nestjs-graphql/event/event-aggregate.args";
import { Event } from "../@generated/prisma-nestjs-graphql/event/event.model";
import { CreateOneEventArgs } from "../@generated/prisma-nestjs-graphql/event/create-one-event.args";
import { DeleteOneEventArgs } from "../@generated/prisma-nestjs-graphql/event/delete-one-event.args";
import { FindFirstEventArgs } from "../@generated/prisma-nestjs-graphql/event/find-first-event.args";
import { FindManyEventArgs } from "../@generated/prisma-nestjs-graphql/event/find-many-event.args";
import { UpdateOneEventArgs } from "../@generated/prisma-nestjs-graphql/event/update-one-event.args";
import { JwtAuthGuard } from "../guards/jwt-auth.guard";
import { EventService } from "../services/event.service";

@Resolver(() => Event)
export class EventResolver {
  constructor(private readonly eventService: EventService) {}

  @Query(() => Event, { nullable: true })
  event(@Args() args: FindFirstEventArgs) {
    return this.eventService.findFirst({
      ...args,
      where: { ...args.where, status: "published" }, // Published events only
      include: {
        user: { include: { detail: true } },
        category: true,
      },
    });
  }

  @Query(() => [Event], { nullable: true })
  events(@Args() args: FindManyEventArgs) {
    return this.eventService.findMany({
      ...args,
      where: { ...args.where, status: "published" }, // Published events only
      include: {
        user: { include: { detail: true } },
        category: true,
      },
    });
  }

  @Query(() => Event, { nullable: true })
  @UseGuards(JwtAuthGuard)
  myEvent(@Args() args: FindFirstEventArgs, @Context() context: any) {
    const userId = context.req.user.id;
    return this.eventService.findFirst({
      ...args,
      where: { ...args.where, userId },
      include: {
        user: { include: { detail: true } },
        category: true,
      },
    });
  }

  @Query(() => [Event], { nullable: true })
  @UseGuards(JwtAuthGuard)
  myEvents(@Args() args: FindManyEventArgs, @Context() context: any) {
    const userId = context.req.user.id;
    return this.eventService.findMany({
      ...args,
      where: { ...args.where, userId },
      include: {
        user: { include: { detail: true } },
        category: true,
      },
    });
  }

  @Query(() => AggregateEvent, { nullable: true })
  async aggregateEvent(@Args() args: EventAggregateArgs) {
    return this.eventService.aggregate({
      ...args,
      where: { ...args.where, status: "published" }, // Published events only
    });
  }

  @Mutation(() => Event, { nullable: true })
  @UseGuards(JwtAuthGuard)
  async createEvent(@Args() args: CreateOneEventArgs, @Context() context: any) {
    const userId = context.req.user.id;
    return this.eventService.create({
      data: {
        ...args.data,
        user: { connect: { id: userId } },
        status: "draft",
        currency: args.data.currency || "JPY",
        isPremium: args.data.isPremium || false,
      },
      include: {
        user: { include: { detail: true } },
        category: true,
      },
    });
  }

  @Mutation(() => Event, { nullable: true })
  @UseGuards(JwtAuthGuard)
  async updateEvent(@Args() args: UpdateOneEventArgs, @Context() context: any) {
    const userId = context.req.user.id;

    // Check ownership
    const existingEvent = await this.eventService.findUnique({
      where: args.where,
    });

    if (existingEvent?.userId !== userId) {
      throw new Error("Unauthorized");
    }

    return this.eventService.update({
      ...args,
      include: {
        user: { include: { detail: true } },
        category: true,
      },
    });
  }

  @Mutation(() => Event, { nullable: true })
  @UseGuards(JwtAuthGuard)
  async deleteEvent(@Args() args: DeleteOneEventArgs, @Context() context: any) {
    const userId = context.req.user.id;

    // Check ownership
    const existingEvent = await this.eventService.findUnique({
      where: args.where,
    });

    if (existingEvent?.userId !== userId) {
      throw new Error("Unauthorized");
    }

    return this.eventService.delete({
      ...args,
    });
  }
}
