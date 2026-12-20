import { IsMongoId, Matches } from 'class-validator';

export class JoinCommunityDto {
  @IsMongoId()
  userId!: string;
}

export class CreateCommunityDto extends JoinCommunityDto {
  @Matches(/\S/)
  name!: string;

  @Matches(/\S/)
  description!: string;

  @Matches(/\S/)
  type!: string;
}
