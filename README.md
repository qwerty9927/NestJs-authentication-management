# NestJS Authentication Management

This project is a robust authentication and role-based authorization system built with [NestJS](https://nestjs.com/), TypeORM, and MySQL. It provides secure user registration, login, JWT-based authentication, refresh tokens, and role management for scalable server-side applications.

## Features

- User registration and login with hashed passwords (bcrypt)
- JWT access and refresh token authentication
- Role-based access control (RBAC)
- Token revocation and tracking
- Modular, testable, and extensible code structure
- TypeORM integration with MySQL
- Environment-based configuration

## Project Structure

```
src/
  controllers/         # Route controllers (e.g., auth)
  dtos/                # Data transfer objects for validation
  entities/            # TypeORM entities (User, Role, UserRole, TokenUsed)
  guards/              # Auth and role guards
  modules/             # NestJS modules (e.g., AuthModule)
  repos/               # Custom repositories for data access
  services/            # Business logic (e.g., AuthService)
  configs/             # Configuration loading
  interfaces/          # TypeScript interfaces for configs
  main.ts              # Application entry point
```

## Database
<img width="319" height="298" alt="image" src="https://github.com/user-attachments/assets/95305ff6-a49c-4786-a845-9b5ad2558921" />

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- pnpm (or npm/yarn)
- MySQL database

### Installation

Clone the repository and install dependencies:

```bash
pnpm install
```

### Environment Variables

Create a `.env` file in the project root with the following variables:

```
DATABASE_HOST=localhost
DATABASE_PORT=3306
DATABASE_USERNAME=your_mysql_user
DATABASE_PASSWORD=your_mysql_password
DATABASE_NAME=your_db_name
JWT_SECRET=your_jwt_secret
JWT_ACCESS_EXPIRES_IN=3600s
JWT_REFRESH_EXPIRES_IN=7d
HASHING_SALT=10
```

### Running the Application

```bash
# Development
pnpm run start:dev

# Production
pnpm run build
pnpm run start:prod
```

### Testing

```bash
# Unit tests
pnpm run test

# End-to-end tests
pnpm run test:e2e

# Test coverage
pnpm run test:cov
```

## API Endpoints

- `POST /api/auth/register` — Register a new user
- `POST /api/auth/login` — Login and receive JWT tokens
- `POST /api/auth/refresh` — Refresh access token
- `POST /api/auth/logout` — Logout and revoke the current access token (requires authentication)
- `GET /api/auth/:id` — Get user profile by ID (requires authentication and admin role)

Role-based and authenticated routes can be protected using the provided guards.

## Technologies Used

- [NestJS](https://nestjs.com/)
- [TypeORM](https://typeorm.io/)
- [MySQL](https://www.mysql.com/)
- [JWT](https://jwt.io/)
- [bcrypt](https://github.com/kelektiv/node.bcrypt.js)
- [class-validator](https://github.com/typestack/class-validator)

## License

This project is UNLICENSED. See the `package.json` for details.
