import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import type { Community } from './community.type';
import { CreateCommunityDto } from './dto/create-community.dto';

@Injectable()
export class CommunitiesService {
  // Temporary in-memory store; data resets whenever the server restarts.
  private readonly communities: Community[] = [];

  findAll(search?: string): Community[] {
    if (!search?.trim()) return [...this.communities];
    const term = search.trim().toLocaleLowerCase();
    return this.communities.filter((community) => community.name.toLocaleLowerCase().includes(term));
  }

  findOne(id: string): Community {
    const community = this.communities.find((item) => item.id === id);
    if (!community) throw new NotFoundException('Community with id "' + id + '" was not found');
    return community;
  }

  create(input: CreateCommunityDto): Community {
    const community: Community = {
      id: randomUUID(),
      name: input.name.trim(),
      description: input.description.trim(),
      type: input.type,
      createdAt: new Date(),
    };
    this.communities.push(community);
    return community;
  }
}
