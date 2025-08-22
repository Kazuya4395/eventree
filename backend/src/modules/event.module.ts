import { Module } from "@nestjs/common";
import { EventService } from "../services/event.service";
import { EventResolver } from "../resolvers/event.resolver";
import { PrismaModule } from "../lib/prisma/prisma.module";

@Module({
  imports: [PrismaModule],
  providers: [EventService, EventResolver],
  exports: [EventService],
})
export class EventModule {}
