# Week 3 — The Core Data Layer


Based on duolgT/full-stack-software-engineering at 8c6ef24. Use Node 22+, npm and a MongoDB replica set. No credentials are included. The temporary userId field allows impersonation during development. Keep this exercise private until sign-in is implemented.

## Implemented requirements and source locations

The complete Users feature and all schema definitions are included in this repository.

| Requirement | Actual implementation |
|---|---|
| Embedded user profile and structured skills | [user.schema.ts](src/core/users/schemas/user.schema.ts) |
| UsersModule | [users.module.ts](src/core/users/users.module.ts) |
| POST /api/users and GET /api/users/:id | [users.controller.ts](src/core/users/users.controller.ts) and [users.service.ts](src/core/users/users.service.ts) |
| User body DTO and nested validation | [create-user.dto.ts](src/core/users/dto/create-user.dto.ts) |
| Community unique slug and text index | [community.schema.ts](src/core/communities/schemas/community.schema.ts) |
| Compound unique membership index | [membership.schema.ts](src/core/communities/schemas/membership.schema.ts) |
| Creator automatically becomes admin; join endpoint | [communities.service.ts](src/core/communities/communities.service.ts) and [communities.controller.ts](src/core/communities/communities.controller.ts) |
| Request validation, invalid IDs and 409 duplicate errors | [main.ts](src/main.ts), [DTOs](src/core/communities/communities.dto.ts), [ObjectIdPipe](src/common/object-id.pipe.ts), [database helper](src/common/database.ts) |
| Build and integration test | [test/core.cjs](test/core.cjs) |

**Verification:** A clean build and the expanded integration test passed on MongoDB 7.0.28 (24 December 2026). The test inspects the actual MongoDB indexes, embedded skills, and all required endpoints and error statuses.

### Key schema declarations

The Users schema uses NestJS Mongoose decorators as in the Week 3 lesson. The embedded Profile and Skill classes have `_id: false`; Profile contains an array of Skill subdocuments. Users have a required, unique email, a required displayName, the default role member, and a default embedded profile.

The community schema declares `slug` as required and unique, then registers `CommunitySchema.index({ name: 'text', description: 'text' })`. The membership schema registers `MembershipSchema.index({ communityId: 1, userId: 1 }, { unique: true })`. The latter uses the explicit field names from the assignment rubric.

### Create a user

`POST /api/users` accepts:

```json
{
  "displayName": "Amina",
  "email": "amina@example.org",
  "profile": {
    "bio": "Developer",
    "location": "Kakuma",
    "skills": [{ "name": "React" }]
  }
}
```

The returned document contains `profile.skills` entries with `verified: false` and `source: "self"`. The role defaults to member. A client cannot set its own verification or role. Missing/malformed fields or ObjectIds produce 400; duplicate email produces 409. `GET /api/users/:id` retrieves a user and returns 404 for a missing user.

The previous name and top-level string-array skills input remains accepted for compatibility and is normalized into the lesson's displayName and profile.skills shape. Existing databases containing the old persisted shape are not migrated automatically; use an isolated development database to demonstrate this assignment.

## Run in PowerShell

In the extracted project folder, run `npm ci`. If using the patch, run `git apply --check core-data-layer.patch` followed by `git apply core-data-layer.patch` from the repository root before installing. The patch leaves previously tracked dist and node_modules files alone. Review changes before staging.

For local MongoDB with mongod and mongosh installed, use a free port 27017. In a first terminal run

```powershell
New-Item -ItemType Directory -Force .data
mongod --dbpath .data --replSet rs0 --bind_ip 127.0.0.1
```

Keep it running. In a second terminal initialize once and wait for PRIMARY.

```powershell
mongosh --eval 'rs.initiate()'
mongosh --eval 'rs.status().members[0].stateStr'
```

Alternatively set $env:MONGODB_URI to your Atlas connection string with a database name. For tests set $env:TEST_MONGODB_URI to a separate development cluster URI with a single host or SRV address. The test creates and drops its own randomly named database and uses port 34129. TEST_MONGODB_URI defaults to local rs0. Set MONGODB_URI explicitly (in .env or the shell), for example mongodb://127.0.0.1:27017/community_db?replicaSet=rs0. Transactions keep the community and admin record together.

```powershell
npm test
npm run start:dev
```

## Try the endpoints

Run once in a new PowerShell terminal. Repeating the same email, slug or membership returns 409. Copy the returned _id values when using Postman.

```powershell
$api = 'http://localhost:3000/api'
function Send-ApiPost($path, $data) {
  Invoke-RestMethod -Method Post -Uri "$api/$path" -ContentType 'application/json' -Body ($data | ConvertTo-Json -Depth 4)
}
$a = Send-ApiPost users @{displayName='Duol'; email='duol@example.org'; profile=@{location='Kakuma'; bio='Developer'; skills=@(@{name='React'}, @{name='JavaScript'})}}
$b = Send-ApiPost users @{displayName='Amina'; email='amina@example.org'}
Invoke-RestMethod "$api/users/$($a._id)"
$c = Send-ApiPost communities @{name='Developers Kenya'; description='Coding in Kakuma'; type='professional'; userId=$a._id}
Invoke-RestMethod "$api/communities/$($c._id)"
Invoke-RestMethod "$api/communities?search=Kakuma"
Send-ApiPost "communities/$($c._id)/members" @{userId=$b._id}
```

The first user becomes admin automatically. The second joins as member. Invalid IDs and unexpected fields return 400. Missing users or communities return 404. MongoDB text search covers words in names and descriptions. The old in-memory sample records are omitted. The API returns MongoDB _id values in place of the former id strings.

# Full-Stack Software Engineering

## Week 0 — Join the Cohort

This assignment demonstrates fundamental TypeScript concepts through a personal cohort introduction.

### Concepts demonstrated

- TypeScript interfaces
- Optional properties
- Typed constants
- Arrays of strings
- Function parameters and return types
- Template literals

### How to run

```bash
npm install
npx tsx cohort/duoldanielgatbel.ts
```

### Expected output

My name is Duol Daniel Gatbel, I am based in Kakuma, Kenya, and my goals are to become a full-stack software engineer, master the MERN stack, build scalable and secure applications.