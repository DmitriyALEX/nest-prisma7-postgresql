import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import type { OnboardingDto } from './dto/onboarding.dto';
import type { Prisma } from 'src/generated/prisma/client';

type User = {
  id: string;
  email: string;
};

@Injectable()
export class OnboardingService {
  constructor(private prisma: PrismaService) {}

  async create(user: User, dto: OnboardingDto) {
    return this.prisma.$transaction(async (tx: Prisma.TransactionClient) => {
      const createdUser = await tx.user.create({
        data: {
          authId: user.id,
          email: user.email,
        },
      });

      const profile = await tx.profile.create({
        data: {
          // id: createdUser.id,
          username: dto.username,
          avatar: dto.avatar ?? null,
        },
      });
      return { createdUser, profile };
    });
  }
}

//upsert = update + insert \\ findUnique + create/update

// const createdUser = await tx.user.upsert({
//   where: { id: user.id },
//   create: {
//     id: user.id,
//     email: user.email,
//   },
//   update: {
//     email: user.email,
//   },
// });
