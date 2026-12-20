import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { required, write } from '../../common/database';
import { CreateUserDto } from './create-user.dto';
import { User } from './user.schema';

@Injectable()
export class UsersService implements OnModuleInit {
  constructor(@InjectModel('User') private readonly users: Model<User>) {}

  async onModuleInit() {
    await this.users.init();
  }

  create(data: CreateUserDto) {
    return write(() => this.users.create(data), 'Email already registered');
  }

  async findOne(id: string) {
    return required(await this.users.findById(id), 'User');
  }
}
