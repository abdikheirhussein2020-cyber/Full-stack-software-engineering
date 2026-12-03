# Core Design Document

## 1. User Stories

1. As a visitor, I want to browse public communities to discover groups matching my interests.
2. As a visitor, I want to search communities by name to find a group quickly.
3. As a registered user, I want to create a community with a name, description, and visibility type.
4. As a registered user, I want to view community details before deciding to join.
5. As a community owner, I want to manage settings and membership so the group remains useful and safe.
6. As a moderator, I want to review posts and comments to enforce community guidelines.
7. As a member, I want to publish posts and comments to participate in discussions.
8. As a platform administrator, I want to manage users and reported content to protect the platform.

## 2. Roles

There are two authorization levels:

- Platform level: USER (ordinary account) and PLATFORM_ADMIN (manages platform-wide users, communities, and reports).
- Community level: MEMBER, MODERATOR, and OWNER. OWNER manages community settings and membership; MODERATOR handles content and member conduct; MEMBER participates in discussions.

A user's platform role is separate from their role in each community. Authorization checks must evaluate the relevant level for each action.

## 3. Entities

### User
- id: UUID primary identifier
- name: string display name
- email: string unique account email
- passwordHash: string securely hashed password
- platformRole: USER or PLATFORM_ADMIN
- createdAt: date-time

### Community
- id: UUID primary identifier
- name: string community name
- description: string purpose and rules summary
- type: public or private
- createdAt: date-time

### Membership
- id: UUID primary identifier
- userId: UUID reference to User
- communityId: UUID reference to Community
- role: MEMBER, MODERATOR, or OWNER
- joinedAt: date-time

### Post
- id: UUID primary identifier
- communityId: UUID reference to Community
- authorId: UUID reference to User
- title: string post title
- body: string post content
- createdAt: date-time
- updatedAt: date-time

### Comment
- id: UUID primary identifier
- postId: UUID reference to Post
- authorId: UUID reference to User
- body: string comment content
- createdAt: date-time
- updatedAt: date-time

## 4. API

All routes are prefixed with /api. Communities routes are implemented now; other routes are planned.

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| GET | /api/communities | List communities; optional ?search=name filters names | Public |
| GET | /api/communities/:id | Get one community; 404 if absent | Public |
| POST | /api/communities | Create a community | Authenticated user (auth planned) |
| GET | /api/users/:id | Get a user profile | Public profile |
| PATCH | /api/users/:id | Update own profile | Owner / platform admin |
| POST | /api/communities/:id/memberships | Join a community | Authenticated user |
| PATCH | /api/communities/:id/memberships/:userId | Change community role | Community owner |
| GET | /api/communities/:id/posts | List community posts | Public / community member |
| POST | /api/communities/:id/posts | Create a post | Community member |
| POST | /api/posts/:id/comments | Comment on a post | Community member |
| DELETE | /api/comments/:id | Delete a comment | Author / moderator / platform admin |

### Communities module implementation notes

CommunitiesService owns a private in-memory Community array. The controller handles HTTP routing and delegates to the service. The service generates UUIDs and timestamps, performs case-insensitive partial name matching, and throws NotFoundException for unknown IDs. Restarting the server clears the array by design.

When MongoDB is introduced, replace the service's array-backed storage operations with repository/database operations while preserving the controller routes and response contract. Authentication and authorization are planned, not implemented in this starter module.
