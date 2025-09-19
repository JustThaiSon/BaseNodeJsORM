# 🚀 Node.js Clean Architecture Base

A production-ready Node.js backend template with TypeScript, Clean Architecture, and modern best practices.

## ✨ Features

- 🏗️ **Clean Architecture** - Domain-driven design with clear separation of concerns
- 🔷 **TypeScript** - Full type safety and modern JavaScript features
- 🗃️ **TypeORM** - Database ORM with migration support
- 🐘 **PostgreSQL** - Robust relational database
- 🔐 **JWT Authentication** - Secure token-based authentication
- 📝 **Swagger UI** - Interactive API documentation
- ✅ **Validation** - Request validation with class-validator
- 🎯 **Clean Code** - ESLint + Prettier configuration
- 🔄 **Hot Reload** - Development with ts-node-dev

## 🏛️ Architecture

```
src/
├── config/          # Configuration files
├── domain/          # Business logic & entities
│   ├── entities/    # Domain entities
│   ├── dtos/        # Data transfer objects
│   └── repositories/ # Repository interfaces
├── infrastructure/ # External concerns
│   └── repositories/ # Repository implementations
├── interfaces/     # External interfaces
│   ├── controllers/ # HTTP controllers
│   ├── routes/     # Route definitions
│   └── middleware/ # Custom middleware
├── services/       # Application services
├── migrations/     # Database migrations
└── utils/          # Utility functions
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- PostgreSQL 12+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd BaseNodeJs
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment setup**
   ```bash
   cp .env.example .env
   # Edit .env with your database credentials
   ```

4. **Database setup**
   ```bash
   # Create database
   npm run db:create
   
   # Run migrations
   npm run migration:run
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

## 📖 API Documentation

Once the server is running, visit:
- **Swagger UI**: http://localhost:3000/api-docs
- **Health Check**: http://localhost:3000/health

## 🗃️ Database Commands

```bash
# Generate new migration
npm run migration:generate -- -n MigrationName

# Run migrations
npm run migration:run

# Revert last migration
npm run migration:revert

# Show migration status
npm run migration:show
```

## 🔐 Authentication

The API uses JWT tokens for authentication:

### Auth Endpoints

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)

## 📦 Product API

Complete CRUD operations for products:

- `GET /api/products` - Get all products (with pagination)
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create new product (protected)
- `PUT /api/products/:id` - Update product (protected)
- `DELETE /api/products/:id` - Delete product (protected)
- `GET /api/products/search?q=keyword` - Search products
- `GET /api/products/category/:category` - Get products by category

## 🛠️ Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm start            # Start production server

# Database
npm run db:create    # Create database
npm run migration:generate  # Generate migration
npm run migration:run       # Run migrations
npm run migration:revert    # Revert last migration
npm run migration:show      # Show migration status
```
│  ├─ repositories/     # Repository interfaces
│  └─ dtos/            # Data Transfer Objects
├─ usecases/           # Application business rules
├─ infrastructure/     # Framework implementations
├─ interfaces/         # Express adapters
│  ├─ controllers/
│  ├─ routes/
│  └─ middlewares/
├─ utils/              # Utility functions
├─ app.ts              # Express app configuration
└─ server.ts           # Application entry point
```

## Features

- **Authentication**: JWT-based login and registration
- **User Management**: User profile management
- **Clean Architecture**: Separation of concerns and dependency inversion
- **TypeScript**: Full type safety
- **Database**: PostgreSQL with TypeORM
- **Validation**: Input validation with class-validator
- **Security**: Helmet, CORS, bcrypt password hashing
- **Error Handling**: Centralized error handling middleware

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- PostgreSQL database
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy environment variables:
   ```bash
   cp .env.example .env
   ```

4. Update the `.env` file with your configuration

5. Start the development server:
   ```bash
   npm run dev
   ```

### Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build the project
- `npm start` - Start production server
- `npm run typeorm` - Run TypeORM CLI commands

### API Endpoints

#### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

#### User
- `GET /api/user/profile` - Get user profile (requires authentication)

### Environment Variables

See `.env.example` for required environment variables.

## Dependencies

### Production
- **express**: Web framework
- **typeorm**: ORM for database operations
- **pg**: PostgreSQL driver
- **bcryptjs**: Password hashing
- **jsonwebtoken**: JWT token handling
- **class-validator**: Input validation
- **helmet**: Security middleware
- **cors**: CORS handling
- **morgan**: HTTP request logger

### Development
- **typescript**: TypeScript compiler
- **ts-node-dev**: Development server with hot reload
- **@types/***: Type definitions

## License

MIT