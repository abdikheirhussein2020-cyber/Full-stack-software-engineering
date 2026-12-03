import { CommunitiesService } from './communities.service';
import { CreateCommunityDto } from './dto/create-community.dto';
export declare class CommunitiesController {
    private readonly communitiesService;
    constructor(communitiesService: CommunitiesService);
    findAll(search?: string): import("./community.type").Community[];
    findOne(id: string): import("./community.type").Community;
    create(dto: CreateCommunityDto): import("./community.type").Community;
}
