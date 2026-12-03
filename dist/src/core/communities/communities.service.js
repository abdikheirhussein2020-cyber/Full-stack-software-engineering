"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommunitiesService = void 0;
const common_1 = require("@nestjs/common");
const node_crypto_1 = require("node:crypto");
let CommunitiesService = class CommunitiesService {
    constructor() {
        this.communities = [];
    }
    findAll(search) {
        if (!search?.trim())
            return [...this.communities];
        const term = search.trim().toLocaleLowerCase();
        return this.communities.filter((community) => community.name.toLocaleLowerCase().includes(term));
    }
    findOne(id) {
        const community = this.communities.find((item) => item.id === id);
        if (!community)
            throw new common_1.NotFoundException('Community with id "' + id + '" was not found');
        return community;
    }
    create(input) {
        const community = {
            id: (0, node_crypto_1.randomUUID)(),
            name: input.name.trim(),
            description: input.description.trim(),
            type: input.type,
            createdAt: new Date(),
        };
        this.communities.push(community);
        return community;
    }
};
exports.CommunitiesService = CommunitiesService;
exports.CommunitiesService = CommunitiesService = __decorate([
    (0, common_1.Injectable)()
], CommunitiesService);
//# sourceMappingURL=communities.service.js.map