/* eslint-disable no-console */
import { ValidationPipe } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { NestFactory } from '@nestjs/core'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'
import cookieParser from 'cookie-parser'
import { graphqlUploadExpress } from 'graphql-upload-minimal'
import { corsOrigin } from './lib/cors-origin'
import { AppModule } from './modules/app.module'

const nestOptions = {
  origin: corsOrigin,
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
  preflightContinue: false,
  optionsSuccessStatus: 204,
  credentials: true
}

const bootstrap = async () => {
  const app = await NestFactory.create(AppModule, {
    cors: { origin: corsOrigin }
  })

  const configService = app.get(ConfigService)
  const port = configService.get('PORT') || 3000
  
  app.useGlobalPipes(new ValidationPipe())
  app.enableCors(nestOptions)
  app.use(cookieParser())
  app.use(graphqlUploadExpress({ maxFileSize: 50000000, maxFiles: 10 }))

  const swaggerOptions = new DocumentBuilder()
    .setTitle('Eventree API')
    .setDescription('Eventree Backend API Documentation')
    .setVersion('1.0')
    .addServer('/')
    .addBearerAuth()
    .build()
  const document = SwaggerModule.createDocument(app, swaggerOptions)
  SwaggerModule.setup('swagger', app, document)

  await app.listen(port)

  console.log(`> Ready on http://localhost:${port}/graphql`)
  console.log(`> Ready on http://localhost:${port}/swagger`)
  console.log(`> Node Environment on ${process.env.NODE_ENV}`)
  console.log(`> App Environment on ${process.env.APP_ENV}`)
}

bootstrap()
