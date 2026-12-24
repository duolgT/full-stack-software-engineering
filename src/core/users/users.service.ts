import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { required, write } from '../../common/database';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from './schemas/user.schema';

@Injectable()
export class UsersService implements OnModuleInit {
  constructor(@InjectModel(User.name) private readonly users: Model<User>) {}

  async onModuleInit() {
    await this.users.init();
  }

  create(data: CreateUserDto) {
    const profile = data.profile ?? {};
    const skills = profile.skills ?? (data.skills ?? []).map(name => ({ name }));
    return write(() => this.users.create({
      displayName: data.displayName ?? data.name,
      email: data.email,
      profile: { bio: profile.bio, location: profile.location, skills },
    }), 'Email already registered');
  }

  async findOne(id: string) {
    return required(await this.users.findById(id), 'User');
  }
}
