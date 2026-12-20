import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { ObjectIdPipe } from '../../common/object-id.pipe';
import { CreateCommunityDto, JoinCommunityDto } from './communities.dto';
import { CommunitiesService } from './communities.service';

@Controller('communities')
export class CommunitiesController {
  constructor(private readonly communities: CommunitiesService) {}

  @Get()
  findAll(@Query('search') search?: string) {
    return this.communities.findAll(search);
  }

  @Get(':id')
  findOne(@Param('id', ObjectIdPipe) id: string) {
    return this.communities.findOne(id);
  }

  @Post()
  create(@Body() data: CreateCommunityDto) {
    return this.communities.create(data);
  }

  @Post(':id/members')
  join(@Param('id', ObjectIdPipe) id: string, @Body() data: JoinCommunityDto) {
    return this.communities.join(id, data.userId);
  }
}
