import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaService } from './prisma/prisma.service';
import { OnboardingModule } from './modules/onboarding/onboarding.module';

@Module({
  imports: [OnboardingModule],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule {}
