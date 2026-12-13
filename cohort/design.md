# Community Platform — System Design

## 1. User Stories

- As a visitor, I want to register an account so that I can access the platform.
- As a registered user, I want to log in so that I can access my account.
- As a user, I want to create a community so that I can bring people together.
- As a user, I want to search for communities so that I can find communities that interest me.
- As a user, I want to join a community so that I can participate in its activities.
- As a community member, I want to read announcements so that I can stay informed.
- As a community administrator, I want to manage members so that I can enforce community rules.
- As a community administrator, I want to publish announcements so that I can communicate with members.
- As a user, I want to update my profile so that my personal information remains accurate.
- As a platform administrator, I want to manage communities so that I can maintain platform integrity.

## 2. Roles

### Platform-level roles

| Role | Responsibilities |
|---|---|
| User | Create communities, join communities and manage their own profile. |
| Platform Administrator | Manage users, moderate communities and administer the platform. |

### Community-level roles

| Role | Responsibilities |
|---|---|
| Member | Read announcements and participate in community activities. |
| Community Administrator | Manage community details, members and announcements. |
| Owner | Manage the community, assign administrators and transfer ownership. |

A user can have different community-level roles in different communities.

## 3. Entities

### User

| Field | Type |
|---|---|
| id | string |
| name | string |
| email | string |
| passwordHash | string |
| role | string |
| isActive | boolean |
| createdAt | Date |

### Community

| Field | Type |
|---|---|
| id | string |
| name | string |
| description | string |
| type | string |
| createdAt | Date |

### Membership

| Field | Type |
|---|---|
| id | string |
| userId | string |
| communityId | string |
| role | string |
| joinedAt | Date |

Each userId and communityId combination must be unique.

### Announcement

| Field | Type |
|---|---|
| id | string |
| communityId | string |
| authorId | string |
| title | string |
| content | string |
| createdAt | Date |

### Payment

| Field | Type |
|---|---|
| id | string |
| userId | string |
| communityId | string |
| amount | number |
| currency | string |
| purpose | string |
| status | string |
| createdAt | Date |

## 4. API

| Method | Endpoint | Description | Success status |
|---|---|---|---|
| GET | /api/communities | Retrieve all communities | 200 |
| GET | /api/communities?search=name | Search communities by name | 200 |
| GET | /api/communities/:id | Retrieve a specific community | 200 |
| POST | /api/communities | Create a community | 201 |
| PATCH | /api/communities/:id | Update a community | 200 |
| DELETE | /api/communities/:id | Delete a community | 204 |
| POST | /api/auth/register | Register a user | 201 |
| POST | /api/auth/login | Authenticate a user | 200 |
| GET | /api/users/me | Retrieve the current user's profile | 200 |
| PATCH | /api/users/me | Update the current user's profile | 200 |
| POST | /api/communities/:id/members | Join a community | 201 |
| GET | /api/communities/:id/members | Retrieve community members | 200 |
| DELETE | /api/communities/:id/members/:userId | Remove a membership | 204 |
| GET | /api/communities/:id/announcements | Retrieve announcements | 200 |
| POST | /api/communities/:id/announcements | Publish an announcement | 201 |
| GET | /api/communities/:id/payments | Retrieve authorised payment records | 200 |
| POST | /api/communities/:id/payments | Create a payment record | 201 |

### Error responses

- 400 Bad Request — Invalid request data.
- 401 Unauthorized — Authentication is required or invalid.
- 403 Forbidden — Insufficient permissions.
- 404 Not Found — Requested resource does not exist.
- 409 Conflict — Duplicate or conflicting data.

### Implementation scope

Week 1 implements listing, searching, retrieving and creating communities using in-memory storage. Authentication, persistent storage, membership management, announcements and payments will be implemented in future development stages.