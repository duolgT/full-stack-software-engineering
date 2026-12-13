import { Community } from './community.type';
export declare class CommunitiesService {
    private readonly communities;
    findAll(search?: string): Community[];
    findOne(id: string): Community;
    create(data: Pick<Community, 'name' | 'description' | 'type'>): Community;
}
