import { Type } from 'class-transformer';
import {
  IsArray, IsEmail, IsObject, IsString, Matches, MaxLength,
  ValidateIf, ValidateNested,
} from 'class-validator';

export class SkillDto {
  @IsString()
  @Matches(/\S/)
  name!: string;
}

export class ProfileDto {
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @MaxLength(500)
  bio?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  location?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SkillDto)
  skills?: SkillDto[];
}

export class CreateUserDto {
  // Prefer the lesson's displayName. Accept the previous application's "name" as a compatibility input.
  @ValidateIf((dto, value) => value !== undefined || dto.name === undefined)
  @IsString()
  @Matches(/\S/)
  displayName?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @Matches(/\S/)
  name?: string;

  @IsEmail()
  email!: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsObject()
  @ValidateNested()
  @Type(() => ProfileDto)
  profile?: ProfileDto;

  // Legacy input; normalized into profile.skills by UsersService.
  @ValidateIf((_, value) => value !== undefined)
  @IsArray()
  @IsString({ each: true })
  @Matches(/\S/, { each: true })
  skills?: string[];
}
