# DInterns Authentication & Role Management API

A secure RESTful Authentication and Role Management API built using **Node.js, Express.js and MongoDB**. This project provides user registration, login, password hashing, JWT-based authentication, role-based access control and administrative user management.

Developed as part of the DInterns Backend Internship – Task 2.

---

## Project Overview

The Authentication and Role Management API provides a secure backend system for managing users with two roles: **Student** and **Admin**.

Users can register and log in using their email and password. Passwords are securely hashed using bcryptjs, and successful authentication generates a JSON Web Token (JWT) for accessing protected routes.

Role-based authorization ensures that users can access only the resources permitted for their assigned roles. Administrators can view user statistics, list registered users and update user roles.

## Key Features

### Authentication
- User registration with input validation.
- Secure login using email and password.
- Password hashing using bcryptjs.
- JWT-based authentication.
- Token expiration and validation.
- Protected profile endpoint.
- Appropriate responses for invalid credentials and unauthorized requests.

### Role-Based Access Control
- Two supported roles: Student and Admin.
- Middleware-based authentication and authorization.
- Student dashboard accessible only to students.
- Admin dashboard accessible only to administrators.
- Unauthorized role access returns HTTP 403.

### Admin Management
- View dashboard statistics.
- Retrieve all registered users.
- Update user roles between Student and Admin.
- Prevent administrators from changing their own role.
- Password hashes are excluded from user responses.

### Security
- Authentication rate limiting.
- Helmet security headers.
- CORS configuration.
- Request body size limitation.
- Password hashing.
- JWT-protected endpoints.
- Centralized error handling.

### Automated Testing
- Automated API tests using Node.js built-in test runner.
- Supertest for HTTP endpoint testing.
- MongoDB Memory Server for isolated database testing.

---

### Test Execution Results

The automated test suite was executed successfully using:

```bash
npm test
```

**Test Summary:**

| Metric | Result |
|---|---:|
| Total Test Cases | 9 |
| Passed | 9 |
| Failed | 0 |
| Success Rate | 100% |

**All 9 automated test cases passed successfully.**

The following scenarios were verified:

1. Successful student registration.
2. Rejection of passwords shorter than the required length.
3. Rejection of invalid login credentials.
4. Blocking access to protected routes without a valid token.
5. Successful student dashboard access.
6. Blocking student access to the admin dashboard.
7. Successful admin dashboard access.
8. Successful admin user listing.
9. Rejection of invalid user roles.

**Result:** The automated test suite completed successfully with zero failures.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modelling |
| bcryptjs | Password hashing |
| JSON Web Token (JWT) | Authentication |
| express-rate-limit | Rate limiting |
| Helmet | HTTP security headers |
| CORS | Cross-origin resource sharing |
| dotenv | Environment configuration |
| Supertest | API testing |
| MongoDB Memory Server | In-memory testing database |
| Nodemon | Development server |

---

## Project Structure

```text
dintern_auth_system/
│
├── src/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   └── adminController.js
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── errorMiddleware.js
│   │   ├── rateLimitMiddleware.js
│   │   └── roleMiddleware.js
│   │
│   ├── models/
│   │   └── User.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── studentRoutes.js
│   │   └── adminRoutes.js
│   │
│   ├── utils/
│   │   └── generateToken.js
│   │
│   └── app.js
│
├── tests/
│   └── auth.test.js
│
├── postman/
│   └── DInterns Authentication & Role Management API.postman_collection.json
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

---

## Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js (18 or later)
- npm
- MongoDB (local installation or MongoDB Atlas)
- Visual Studio Code
- Postman

### 1. Clone the Repository

```bash
git clone https://github.com/ajitesh16/dintern_auth_system.git
```

Navigate to the project directory:

```bash
cd dintern_auth_system
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root directory.

Use `.env.example` as a reference.

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/dintern_auth_system
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=1h
BCRYPT_SALT_ROUNDS=12
```

**Important:** Replace the MongoDB URI with your actual MongoDB connection string if you are using MongoDB Atlas.

Generate a strong, unique JWT secret. Never upload your actual `.env` file or database credentials to GitHub.

### 4. Start the Server

For development:

```bash
npm run dev
```

For normal execution:

```bash
npm start
```

The default server address is:

```text
http://localhost:5000
```

The port can be changed through the `PORT` environment variable.

To verify that the API is running, open:

```text
http://localhost:5000/
```

Expected response:

```json
{
  "success": true,
  "message": "DInterns Authentication API is running."
}
```

---

## API Documentation

**Base URL:**

```text
http://localhost:5000
```

### Authentication Endpoints

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new user | Public |
| POST | `/api/auth/login` | Authenticate a user | Public |
| GET | `/api/auth/me` | Retrieve logged-in user profile | Authenticated |

### Student Endpoints

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/student/dashboard` | Access student dashboard | Student |

### Admin Endpoints

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/admin/dashboard` | Retrieve admin dashboard statistics | Admin |
| GET | `/api/admin/users` | Retrieve all registered users | Admin |
| PATCH | `/api/admin/users/:id/role` | Update a user's role | Admin |

---

## API Request Examples

### 1. User Registration

**Endpoint:**

```http
POST /api/auth/register
```

**Request Body:**

```json
{
  "name": "Rahul Sharma",
  "email": "rahul@example.com",
  "password": "StrongPass123"
}
```

**Successful Response:** `201 Created`

A new student account is created, and a JWT token is returned.

Public registration creates student accounts only. An admin role cannot be assigned through the public registration request.

### 2. User Login

**Endpoint:**

```http
POST /api/auth/login
```

**Request Body:**

```json
{
  "email": "rahul@example.com",
  "password": "StrongPass123"
}
```

**Successful Response:** `200 OK`

Returns the authenticated user's information and JWT token.

### 3. Get User Profile

**Endpoint:**

```http
GET /api/auth/me
```

**Authorization:**

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

Returns the profile information of the currently authenticated user.

### 4. Student Dashboard

**Endpoint:**

```http
GET /api/student/dashboard
```

Requires a valid JWT belonging to a user with the `student` role.

### 5. Admin Dashboard

**Endpoint:**

```http
GET /api/admin/dashboard
```

Requires a valid JWT belonging to an administrator.

Returns statistics including:

- Total registered users.
- Number of students.
- Number of administrators.

### 6. List All Users

**Endpoint:**

```http
GET /api/admin/users
```

Requires administrator authentication.

Returns registered user details without exposing password hashes.

### 7. Update User Role

**Endpoint:**

```http
PATCH /api/admin/users/:id/role
```

**Request Body:**

```json
{
  "role": "admin"
}
```

Supported roles:

- `student`
- `admin`

Only an authenticated administrator can update another user's role. An administrator cannot change their own role through this endpoint.

---

## Authentication and Authorization Workflow

1. A user registers with their name, email and password.
2. The backend validates the supplied information.
3. The password is hashed using bcryptjs before being stored in MongoDB.
4. The user logs in using their registered credentials.
5. The backend verifies the password and generates a JWT.
6. The client sends the JWT in the Authorization header when accessing protected endpoints.
7. Authentication middleware verifies the token.
8. Role-based middleware checks whether the user has permission to access the requested resource.
9. The API returns the appropriate response.

---

## Admin Account Setup

Public registration intentionally creates student accounts only.

To initialize the first administrator, register an account and promote the verified account through a controlled MongoDB operation.

Example using MongoDB shell:

```javascript
use dintern_auth_system

db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

After promotion, log in using that account to obtain an administrator JWT.

Keep administrator access restricted to trusted accounts.

---

## Postman API Testing

The project includes a Postman collection containing the API requests used for manual testing.

**Collection location:**

```text
postman/
```

### Import Instructions

1. Open Postman.
2. Click **Import**.
3. Select the exported collection JSON file from the `postman` folder.
4. Import the collection.
5. Start the backend server.
6. Execute the requests to test the endpoints.

The collection covers:

- Student registration.
- Student login.
- Profile retrieval.
- Student dashboard access.
- Unauthorized admin access.
- Admin account setup and login.
- Admin dashboard.
- User listing.
- User role updates.
- Invalid password handling.
- Missing authentication token.
- Invalid JWT.
- Authentication rate limiting.

For protected endpoints, provide a valid Bearer token in the Authorization tab.

---

## Automated Testing

The project uses Node.js's built-in test runner, Supertest and MongoDB Memory Server.

Run the automated test suite:

```bash
npm test
```

The tests cover:

- Successful student registration.
- Password validation.
- Invalid login credentials.
- Protected routes without authentication.
- Student dashboard access.
- Student access restrictions for admin routes.
- Admin dashboard access.
- Admin user listing.
- Invalid role updates.

The automated tests use an isolated in-memory MongoDB database and do not require the production or Atlas database.

---

## HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Resource created successfully |
| 400 | Invalid request or validation error |
| 401 | Authentication required or invalid credentials |
| 403 | Access forbidden due to insufficient permissions |
| 404 | Requested resource not found |
| 409 | User account already exists |
| 429 | Too many authentication attempts |
| 500 | Internal server error |

---

## Security Considerations

- Passwords are never stored in plain text.
- Passwords are hashed using bcryptjs.
- JWT tokens have configurable expiration.
- Protected endpoints require valid authentication.
- Role-based access is enforced on the backend.
- Authentication routes have rate limiting.
- Helmet adds security-related HTTP headers.
- Environment variables are used for sensitive configuration.
- Password hashes are excluded from public user responses.

**Production considerations:** Use HTTPS, configure a shared rate-limit store for multi-instance deployments, and consider adding email verification, refresh-token rotation and audit logging before production deployment.

---

## Future Enhancements

- Email verification and password reset.
- Refresh token implementation.
- User account activation and deactivation.
- More granular role and permission management.
- Admin audit logs.
- API documentation using Swagger/OpenAPI.
- Deployment to a cloud hosting platform.

---

## Repository

**GitHub:** [https://github.com/ajitesh16/dintern_auth_system](https://github.com/ajitesh16/dintern_auth_system)

---

_Developed as part of the **DInterns Backend Internship – Task 2: Authentication and Role Management System**._

**Technologies:** Node.js | Express.js | MongoDB | JWT | bcryptjs

