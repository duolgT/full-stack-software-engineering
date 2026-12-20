import { Type } from 'class-transformer';
import { IsArray, IsEmail, IsObject, IsString, Matches, ValidateIf, ValidateNested } from 'class-validator';

class ProfileDto {
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  bio?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  location?: string;
}

export class CreateUserDto {
  @Matches(/\S/)
  name!: string;

  @IsEmail()
  email!: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsObject()
  @ValidateNested()
  @Type(() => ProfileDto)
  profile?: ProfileDto;

  @ValidateIf((_, value) => value !== undefined)
  @IsArray()
  @Matches(/\S/, { each: true })
  skills?: string[];
}
