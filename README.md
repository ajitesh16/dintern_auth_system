# DInterns Authentication and Role Management API

Secure REST API using Node.js, Express, MongoDB, bcrypt password hashing, expiring JWTs and role-based access control.

## Features
- Student registration and login; passwords hashed with bcryptjs.
- Expiring JWT bearer tokens and protected profile endpoint.
- Student/admin authorization enforced on the server.
- Admin dashboard, user listing and role updates.
- Authentication rate limiting, Helmet security headers and CORS.
- Automated tests using Node's test runner, Supertest and in-memory MongoDB.

## Setup
1. Install Node.js 18+ and have MongoDB local or Atlas ready.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Set `MONGODB_URI` and a long, unique `JWT_SECRET`. Never commit `.env`.
5. Run `npm run dev`. API runs at `http://localhost:5000`.

## Endpoints
| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register` | Public (creates student) |
| POST | `/api/auth/login` | Public |
| GET | `/api/auth/me` | Authenticated |
| GET | `/api/student/dashboard` | Student |
| GET | `/api/admin/dashboard` | Admin |
| GET | `/api/admin/users` | Admin |
| PATCH | `/api/admin/users/:id/role` | Admin |

Protected routes require `Authorization: Bearer YOUR_TOKEN`.

### Register body
`{"name":"Student Name","email":"student@example.com","password":"StrongPass123"}`

### Login body
`{"email":"student@example.com","password":"StrongPass123"}`

Public registration always creates a student; it ignores any requested role. To create the first admin, register an account, then promote it using a controlled MongoDB operation after verifying the email:
```javascript
use dintern_auth_system
db.users.updateOne({email:"admin@example.com"},{$set:{role:"admin"}})
```
Then log in as that user to get an admin token. Do not expose admin creation publicly.

## Tests
Run `npm test`. Tests use MongoDB Memory Server and do not require your Atlas database.

## Environment variables
`PORT`, `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `BCRYPT_SALT_ROUNDS`.

## Security notes
Keep `.env` private, use HTTPS in production, and never put tokens in URLs. The included rate limiter uses in-memory storage; configure a shared store for multi-instance production deployments. Add email verification, refresh-token rotation and audit logging before production use.
