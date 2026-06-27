import { IsString, MinLength, IsOptional, IsUrl } from 'class-validator';

export class OnboardingDto {
  @IsString({ message: 'username must be a string' })
  @MinLength(4, { message: 'length must be min 4 chars' })
  username!: string;

  @IsOptional()
  @IsUrl({}, { message: 'avatar must be a URL' })
  avatar!: string;
}
