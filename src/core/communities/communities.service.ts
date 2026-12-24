import { BadRequestException, Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { required, write } from '../../common/database';
import { Membership } from './schemas/membership.schema';
import { UsersService } from '../users/users.service';
import { Community } from './schemas/community.schema';
import { CreateCommunityDto } from './communities.dto';

@Injectable()
export class CommunitiesService implements OnModuleInit {
  constructor(
    @InjectModel(Community.name) private readonly communities: Model<Community>,
    @InjectModel(Membership.name) private readonly memberships: Model<Membership>,
    private readonly users: UsersService,
  ) {}

  async onModuleInit() {
    await Promise.all([this.communities.init(), this.memberships.init()]);
  }

  findAll(search?: string) {
    if (search !== undefined && typeof search !== 'string') {
      throw new BadRequestException('Expected one search string');
    }
    const term = search?.trim();
    return this.communities.find(term ? { $text: { $search: term } } : {}).exec();
  }

  async findOne(id: string) {
    return required(await this.communities.findById(id), 'Community');
  }

  async create({ userId, name, description, type }: CreateCommunityDto) {
    const slug = name.normalize('NFKC').toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
    if (!slug) throw new BadRequestException('Name needs a letter or number');
    const creator = await this.users.findOne(userId);

    return write(() => this.communities.db.transaction(async session => {
      const community = new this.communities({
        name, description, type, slug, createdBy: creator._id,
      });
      await community.save({ session });
      await new this.memberships({
        communityId: community._id, userId: creator._id, role: 'admin',
      }).save({ session });
      return community;
    }), 'Community slug already exists');
  }

  async join(id: string, userId: string) {
    const community = await this.findOne(id);
    const user = await this.users.findOne(userId);
    return write(() => this.memberships.create({
      communityId: community._id, userId: user._id, role: 'member',
    }), 'User already belongs to this community');
  }
}
