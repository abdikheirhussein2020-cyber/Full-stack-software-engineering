import type { Community } from './community.type';
import { CreateCommunityDto } from './dto/create-community.dto';
export declare class CommunitiesService {
    private readonly communities;
    findAll(search?: string): Community[];
    findOne(id: string): Community;
    create(input: CreateCommunityDto): Community;
}
