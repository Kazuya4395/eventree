import { join } from "path";
import { ApolloServerPluginCacheControl } from "@apollo/server/plugin/cacheControl";
import { ApolloServerPluginLandingPageLocalDefault } from "@apollo/server/plugin/landingPage/default";
import responseCachePlugin from "@apollo/server-plugin-response-cache";
import { ApolloDriver, ApolloDriverConfig } from "@nestjs/apollo";
import { CacheModule } from "@nestjs/cache-manager";
import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { GraphQLModule } from "@nestjs/graphql";
import { modules } from "./modules";
import { PrismaService } from "../lib/prisma/prisma.service";
import { LoggerMiddleware } from "./middlewares";

@Module({
  imports: [
    ConfigModule.forRoot({ cache: true, isGlobal: true }),
    CacheModule.register({ isGlobal: true }),
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), "src/schema.graphql"),
      sortSchema: true,
      playground: false,
      introspection: true,
      plugins: [
        ApolloServerPluginLandingPageLocalDefault(),
        ApolloServerPluginCacheControl({
          defaultMaxAge: process.env.NODE_ENV === "production" ? 10800 : 0,
        }),
        responseCachePlugin(),
      ],
      context: ({ req, res }) => ({ req, res }),
    }),
    ...modules,
  ],
  providers: [PrismaService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes("*");
  }
}
