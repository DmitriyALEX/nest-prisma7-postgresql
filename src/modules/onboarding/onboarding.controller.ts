import { Controller, Post, Req, Body, UseGuards } from '@nestjs/common';
import { OnboardingService } from './onboarding.service';
import type { OnboardingDto } from './dto/onboarding.dto';
import { AuthGuard } from '../../auth/guards/auth.guard';
import type { Request } from 'express';

@Controller('onboarding')
export class OnboardingController {
  constructor(private readonly onboardingService: OnboardingService) {}

  @UseGuards(AuthGuard)
  @Post()
  create(@Req() req: Request, @Body() dto: OnboardingDto) {
    return this.onboardingService.create(req.user, dto);
  }

  // @Post()
  // createUser() {
  //   return this.onboardingService.createUser()
  // }

  //  createProfile() {
  //   return this.onboardingService.createProfile()
  //  }
}
