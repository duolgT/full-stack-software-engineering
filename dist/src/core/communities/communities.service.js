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
    communities = [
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
    findAll(search) {
        if (!search?.trim()) {
            return this.communities;
        }
        const query = search.trim().toLowerCase();
        return this.communities.filter((community) => community.name.toLowerCase().includes(query));
    }
    findOne(id) {
        const community = this.communities.find((community) => community.id === id);
        if (!community) {
            throw new common_1.NotFoundException(`Community with ID ${id} not found`);
        }
        return community;
    }
    create(data) {
        if (!data ||
            typeof data.name !== 'string' ||
            typeof data.description !== 'string' ||
            typeof data.type !== 'string' ||
            !data.name.trim() ||
            !data.description.trim() ||
            !data.type.trim()) {
            throw new common_1.BadRequestException('Name, description and type are required');
        }
        const community = {
            id: (0, node_crypto_1.randomUUID)(),
            name: data.name.trim(),
            description: data.description.trim(),
            type: data.type.trim(),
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