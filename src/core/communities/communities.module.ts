import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Membership, MembershipSchema } from './schemas/membership.schema';
import { UsersModule } from '../users/users.module';
import { Community, CommunitySchema } from './schemas/community.schema';
import { CommunitiesController } from './communities.controller';
import { CommunitiesService } from './communities.service';

@Module({
  imports: [
    UsersModule,
    MongooseModule.forFeature([
      { name: Community.name, schema: CommunitySchema },
      { name: Membership.name, schema: MembershipSchema },
    ]),
  ],
  controllers: [CommunitiesController],
  providers: [CommunitiesService],
})
export class CommunitiesModule {}
