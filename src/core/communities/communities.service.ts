import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { randomUUID } from 'node:crypto';
import { Community } from './community.type';

@Injectable()
export class CommunitiesService {

  private readonly communities: Community[] = [
    {
      id: '1',
      name: 'Umoja Estate',
      description: 'A residential community',
      type: 'estate',
      createdAt: new Date(),
    },
    {
      id: '2',
      name: 'Developers Kenya',
      description: 'A community for software developers',
      type: 'professional',
      createdAt: new Date(),
    },
    {
      id: '3',
      name: 'Football Club',
      description: 'A community for football lovers',
      type: 'sports',
      createdAt: new Date(),
    },
  ];

  findAll(search?: string): Community[] {
    if (!search?.trim()) {
      return this.communities;
    }

    const query = search.trim().toLowerCase();

    return this.communities.filter((community) =>
      community.name.toLowerCase().includes(query),
    );
  }

  findOne(id: string): Community {
    const community = this.communities.find(
      (community) => community.id === id,
    );

    if (!community) {
      throw new NotFoundException(
        `Community with ID ${id} not found`,
      );
    }

    return community;
  }

  create(
    data: Pick<Community, 'name' | 'description' | 'type'>,
  ): Community {
    if (
      !data ||
      typeof data.name !== 'string' ||
      typeof data.description !== 'string' ||
      typeof data.type !== 'string' ||
      !data.name.trim() ||
      !data.description.trim() ||
      !data.type.trim()
    ) {
      throw new BadRequestException(
        'Name, description and type are required',
      );
    }

    const community: Community = {
      id: randomUUID(),
      name: data.name.trim(),
      description: data.description.trim(),
      type: data.type.trim(),
      createdAt: new Date(),
    };

    this.communities.push(community);

    return community;
  }
}