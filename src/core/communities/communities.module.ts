import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { MembershipSchema } from '../memberships/membership.schema';
import { UsersModule } from '../users/users.module';
import { CommunitySchema } from './community.schema';
import { CommunitiesController } from './communities.controller';
import { CommunitiesService } from './communities.service';

@Module({
  imports: [
    UsersModule,
    MongooseModule.forFeature([
      { name: 'Community', schema: CommunitySchema },
      { name: 'Membership', schema: MembershipSchema },
    ]),
  ],
  controllers: [CommunitiesController],
  providers: [CommunitiesService],
})
export class CommunitiesModule {}
