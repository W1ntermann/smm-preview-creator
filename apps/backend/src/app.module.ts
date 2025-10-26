import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ProjectsModule } from './projects/projects.module';
import { TemplatesModule } from './templates/templates.module';
import { MediaModule } from './media/media.module';
import { ExportsModule } from './exports/exports.module';
import { AiModule } from './ai/ai.module';
import { BillingModule } from './billing/billing.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    AuthModule,
    UsersModule,
    ProjectsModule,
    TemplatesModule,
    MediaModule,
    ExportsModule,
    AiModule,
    BillingModule,
  ],
})
export class AppModule {}
