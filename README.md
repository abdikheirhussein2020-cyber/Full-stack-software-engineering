# Full-stack Software Engineering

NestJS API starter for the community platform.

## Requirements
- Node.js 20 or newer
- npm

## Run locally

    npm install
    npm run start:dev

The API listens on http://localhost:3000. All routes use the /api prefix.

## Communities endpoints
- GET /api/communities — list all communities
- GET /api/communities?search=design — case-insensitive partial name search
- GET /api/communities/:id — fetch one community (404 if missing)
- POST /api/communities — create a community

Example POST JSON body:

    { "name": "Design Community", "description": "A place to discuss design.", "type": "public" }

The type must be public or private. The response includes a generated UUID and createdAt timestamp.

## Persistence
Communities are stored in an array inside CommunitiesService. Data is intentionally lost when the server restarts. MongoDB is the planned next step; the controller delegates to the service so its HTTP interface can remain unchanged.

See docs/design.md for user stories, roles, entities, and API design.
