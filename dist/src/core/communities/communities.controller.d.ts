import { CommunitiesService } from './communities.service';
import { Community } from './community.type';
export declare class CommunitiesController {
    private readonly communitiesService;
    constructor(communitiesService: CommunitiesService);
    findAll(search?: string): Community[];
    findOne(id: string): Community;
    create(data: Pick<Community, 'name' | 'description' | 'type'>): Community;
}
