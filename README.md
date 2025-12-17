# VOITH Backend Task - Car Management API

A RESTful API for car management built with Node.js, Express, TypeScript, and Prisma ORM.

---

## Table of Contents

1. [Features](#features)
2. [Tech Stack](#tech-stack)
3. [Prerequisites](#prerequisites)
4. [Project Structure](#project-structure)
5. [Installation](#installation)
6. [Environment Setup](#environment-setup)
7. [Database Setup](#database-setup)
8. [Running the Server](#running-the-server)
9. [API Documentation](#api-documentation)
10. [Testing with Postman](#testing-with-postman)
11. [Validation Rules](#validation-rules)
12. [Additional Features (Optional)](#additional-features-optional)
13. [Not Implemented](#not-implemented)
14. [Assumptions](#assumptions)

---

## Features

- JWT-based authentication
- Car CRUD operations
- CSV bulk import
- Admin user seeding

---

## Tech Stack

- Node.js (v18+)
- Express.js
- TypeScript
- Prisma ORM
- MySQL / MariaDB
- JSON Web Tokens (JWT)
- Multer (file uploads)
- csv-parse (CSV parsing)

---

## Prerequisites

Before starting, ensure you have the following installed:

- Node.js (version 18 or higher)
- npm (comes with Node.js)
- MySQL or MariaDB server (local installation or remote/managed service)
- Postman or any API testing tool (optional, for testing)

---

## Project Structure

```
voith-backend-task/
├── prisma/
│   ├── schema.prisma          # Database schema definition
│   └── migrations/            # Database migration files
├── postman/
│   └── voith-backend-api.postman_collection.json
├── src/
│   ├── config/
│   │   ├── database.config.ts # Database connection and initialization
│   │   └── index.ts           # Environment validation
│   ├── controllers/
│   │   ├── auth.controller.ts # Authentication logic
│   │   └── car.controller.ts  # Car CRUD and CSV upload logic
│   ├── lib/
│   │   ├── errors.ts          # Custom error classes
│   │   └── jwt.ts             # JWT service
│   ├── middleware/
│   │   └── auth.middleware.ts # JWT authentication middleware
│   ├── routes/
│   │   ├── auth.routes.ts     # /auth routes
│   │   └── car.routes.ts      # /cars routes
│   ├── services/
│   │   ├── auth.service.ts    # Authentication business logic
│   │   └── car.service.ts     # Car business logic
│   ├── utils/
│   │   └── crypto.utils.ts    # Password hashing
│   ├── app.ts                 # Express app configuration
│   ├── seed.ts                # Admin user seeding
│   └── server.ts              # Server entry point
├── .env.example               # Environment template
├── .gitignore                 # Git ignore rules
├── .prettierrc                # Prettier configuration
├── .prettierignore            # Prettier ignore rules
├── eslint.config.mts          # ESLint configuration
├── nodemon.json               # Nodemon configuration for development
├── package.json               # Project dependencies and scripts
├── package-lock.json          # Dependency lock file
├── prisma.config.ts           # Prisma configuration
├── tsconfig.json              # TypeScript configuration
└── README.md                  # Project documentation
```

### Directory Descriptions

| Directory    | Purpose                                                 |
| ------------ | ------------------------------------------------------- |
| config/      | Configuration files for database, environment variables |
| controllers/ | Request handlers, input validation, response formatting |
| lib/         | Custom errors and JWT handling                          |
| middleware/  | Express middleware for authentication                   |
| routes/      | Route definitions and endpoint mapping                  |
| services/    | Business logic and database operations                  |
| utils/       | Helper functions (password hashing)                     |

---

## Installation

### Step 1: Clone the Repository

**Using SSH:**

```bash
git clone git@github.com:MysticMilan369/voith-backend-task.git
cd voith-backend-task
```

**Using HTTPS:**

```bash
git clone https://github.com/MysticMilan369/voith-backend-task.git
cd voith-backend-task
```

### Step 2: Install Dependencies

```bash
npm install
```

---

## Environment Setup

### Step 1: Create Environment File

**Linux/macOS:**

```bash
cp .env.example .env
```

**Windows (Command Prompt):**

```cmd
copy .env.example .env
```

**Windows (PowerShell):**

```powershell
Copy-Item .env.example .env
```

### Step 2: Configure Environment Variables

Open `.env` and update the following:

```env
NODE_ENV=development
PORT=3000
DATABASE_URL=mysql://username:password@host:port/database_name
JWT_SECRET=your-secure-secret-key-minimum-32-characters
JWT_EXPIRES_IN=7d
```

### Environment Variables Description

| Variable       | Description                               | Example                                       |
| -------------- | ----------------------------------------- | --------------------------------------------- |
| NODE_ENV       | Application environment                   | development, production                       |
| PORT           | Server port                               | 3000                                          |
| DATABASE_URL   | MySQL connection string                   | mysql://root:password@localhost:3306/voith_db |
| JWT_SECRET     | Secret key for JWT signing (min 32 chars) | your-very-secure-secret-key-here              |
| JWT_EXPIRES_IN | JWT token expiration                      | 7d, 24h, 1h                                   |

### Database URL Format

```
mysql://[username]:[password]@[host]:[port]/[database_name]
```

Examples:

- Local: `mysql://root:password@localhost:3306/voith_db`
- Remote: `mysql://admin:pass@db.example.com:3306/voith_db`

---

## Database Setup

### Option 1: Local MySQL Server

Ensure MySQL is running on your machine:

**Linux:**

```bash
# Check MySQL status
sudo systemctl status mysql

# Start MySQL if not running
sudo systemctl start mysql
```

**Windows:**

```cmd
# Check MySQL status (run as Administrator)
sc query mysql

# Start MySQL if not running (run as Administrator)
net start mysql
```

Alternatively on Windows, you can use MySQL Workbench or start MySQL from the Services application (services.msc).

### Option 2: Remote/Managed Database

If using a managed database service (AWS RDS, PlanetScale, Aiven, etc.), obtain the connection URL from your provider and add it to `.env`.

### Run Database Migrations

After configuring the database URL, run:

```bash
npm run setup
```

This command will:

1. Generate Prisma client
2. Run database migrations (creates tables)

Note: The server automatically creates the database if it does not exist when starting.

---

## Running the Server

### Development Mode

```bash
npm run dev
```

The server will:

1. Create the database if it does not exist
2. Connect to the database
3. Seed the admin user if not present
4. Start on the configured port (default: 3000)

### Production Mode

```bash
# Build the project
npm run build

# Start production server
npm start
```

### Available Scripts

| Script          | Command                   | Description                               |
| --------------- | ------------------------- | ----------------------------------------- |
| dev             | `npm run dev`             | Start development server with hot reload  |
| build           | `npm run build`           | Compile TypeScript to JavaScript          |
| start           | `npm start`               | Run compiled production server            |
| setup           | `npm run setup`           | Generate Prisma client and run migrations |
| prisma:generate | `npm run prisma:generate` | Generate Prisma client                    |
| prisma:migrate  | `npm run prisma:migrate`  | Run database migrations                   |
| lint            | `npm run lint`            | Run ESLint                                |
| format          | `npm run format`          | Format code with Prettier                 |

---

## API Documentation

Base URL: `http://localhost:3000`

### Authentication

All car endpoints require a valid JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

### Default Admin Credentials

```
Email: admin@example.com
Password: Admin@123
```

---

### Endpoints

#### Health Check

| Method | Endpoint | Description         | Auth |
| ------ | -------- | ------------------- | ---- |
| GET    | /health  | Check server status | No   |

**Request:**

```
GET http://localhost:3000/health
```

**Response:**

```json
{
  "status": "ok"
}
```

---

#### Authentication

| Method | Endpoint    | Description | Auth |
| ------ | ----------- | ----------- | ---- |
| POST   | /auth/login | User login  | No   |

**Request:**

```
POST http://localhost:3000/auth/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```

**Response (Success):**

```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Response (Error):**

```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

---

#### Cars

| Method | Endpoint         | Description          | Auth |
| ------ | ---------------- | -------------------- | ---- |
| GET    | /cars            | List all cars        | Yes  |
| GET    | /cars/:id        | Get car by ID        | Yes  |
| POST   | /cars            | Create a car         | Yes  |
| PUT    | /cars/:id        | Update a car         | Yes  |
| DELETE | /cars/:id        | Delete a car         | Yes  |
| POST   | /cars/upload-csv | Bulk import from CSV | Yes  |

---

##### GET /cars - List Cars

**Request:**

```
GET http://localhost:3000/cars
Authorization: Bearer <token>
```

**Query Parameters:**

| Parameter  | Type   | Description                             | Default |
| ---------- | ------ | --------------------------------------- | ------- |
| limit      | number | Maximum results to return               | 10      |
| offset     | number | Number of results to skip               | 0       |
| search     | string | Search in makeName, modelName, trimName | -       |
| makeName   | string | Filter by make name                     | -       |
| modelName  | string | Filter by model name                    | -       |
| engineType | string | Filter by engine type                   | -       |
| bodyType   | string | Filter by body type                     | -       |

**Examples:**

```
# Basic pagination
GET http://localhost:3000/cars?limit=5&offset=0

# Search
GET http://localhost:3000/cars?search=Toyota

# Filter by body type
GET http://localhost:3000/cars?bodyType=Sedan

# Combined filters
GET http://localhost:3000/cars?makeName=Toyota&engineType=Gas&limit=10
```

**Response:**

```json
{
  "success": true,
  "data": {
    "cars": [
      {
        "id": 1,
        "makeName": "Toyota",
        "modelName": "Camry",
        "trimName": "XLE",
        "engineType": "Gas",
        "bodyType": "Sedan",
        ...
      }
    ],
    "total": 100,
    "limit": 10,
    "offset": 0
  }
}
```

---

##### GET /cars/:id - Get Car by ID

**Request:**

```
GET http://localhost:3000/cars/1
Authorization: Bearer <token>
```

**Response:**

```json
{
  "success": true,
  "data": {
    "id": 1,
    "makeName": "Toyota",
    "modelName": "Camry",
    ...
  }
}
```

---

##### POST /cars - Create Car

**Request:**

```
POST http://localhost:3000/cars
Authorization: Bearer <token>
Content-Type: application/json

{
  "makeName": "Toyota",
  "modelName": "Camry",
  "trimName": "XLE Premium",
  "trimDescription": "4dr Sedan (2.5L 4cyl 8A)",
  "engineType": "Gas",
  "engineFuelType": "Premium Unleaded",
  "engineCylinders": "4",
  "engineSize": 2.5,
  "engineHorsepowerHp": 203,
  "engineHorsepowerRpm": 6600,
  "engineDriveType": "Front Wheel Drive",
  "bodyType": "Sedan",
  "bodyDoors": 4,
  "bodySeats": 5
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "id": 1,
    "makeName": "Toyota",
    "modelName": "Camry",
    ...
  }
}
```

---

##### PUT /cars/:id - Update Car

**Request:**

```
PUT http://localhost:3000/cars/1
Authorization: Bearer <token>
Content-Type: application/json

{
  "engineHorsepowerHp": 250,
  "trimName": "XLE Premium Updated"
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "id": 1,
    "makeName": "Toyota",
    "engineHorsepowerHp": 250,
    ...
  }
}
```

---

##### DELETE /cars/:id - Delete Car

**Request:**

```
DELETE http://localhost:3000/cars/1
Authorization: Bearer <token>
```

**Response:**

```json
{
  "success": true,
  "message": "Car deleted successfully"
}
```

---

##### POST /cars/upload-csv - CSV Bulk Import

**Request:**

```
POST http://localhost:3000/cars/upload-csv
Authorization: Bearer <token>
Content-Type: multipart/form-data

file: <csv-file>
```

**CSV Format:**

The CSV file must have the following headers:

```csv
Make Name,Model Name,Trim Name,Trim Description,Engine Type,Engine Fuel Type,Engine Cylinders,Engine Size,Engine Horsepower Hp,Engine Horsepower Rpm,Engine Drive Type,Body Type,Body Doors,Body Seats
Toyota,Camry,XLE,4dr Sedan,Gas,Premium Unleaded,4,2.5,203,6600,Front Wheel Drive,Sedan,4,5
```

**CSV Numeric Field Handling:**

The CSV import handles alphanumeric values in numeric fields (engineCylinders, engineSize, engineHorsepowerHp, engineHorsepowerRpm, bodyDoors, bodySeats) as follows:

| Input Value | Result  | Explanation                             |
| ----------- | ------- | --------------------------------------- |
| `4`         | 4       | Pure numeric - used as-is               |
| `4 Cyl`     | 4       | Numeric extracted from alphanumeric     |
| `2.5L`      | 2.5     | Numeric extracted from alphanumeric     |
| `V6`        | 6       | Numeric extracted from alphanumeric     |
| (empty)     | null    | Empty values stored as null             |
| `N/A`       | Invalid | Alphabet only (no digits) - row skipped |
| `Cyl`       | Invalid | Alphabet only (no digits) - row skipped |
| `-`         | Invalid | No numeric value - row skipped          |

This approach handles real-world CSV data where numeric fields often contain units or descriptive text (e.g., "4 Cyl", "2.5L", "203 HP"). Rows with alphabet-only values in numeric fields are invalidated.

**Response:**

```json
{
  "success": true,
  "data": {
    "totalRows": 100,
    "inserted": 95,
    "skipped": 5,
    "invalidRows": [
      {
        "row": 10,
        "errors": ["Make Name is required"]
      }
    ]
  }
}
```

---

## Testing with Postman

### Step 1: Import Collection

1. Open Postman
2. Click "Import"
3. Select file: `postman/voith-backend-api.postman_collection.json`

### Step 2: Collection Variables

The collection includes the following variables:

| Variable | Default Value         | Description                            |
| -------- | --------------------- | -------------------------------------- |
| baseUrl  | http://localhost:3000 | API base URL                           |
| token    | (empty)               | JWT token (auto-populated after login) |

To modify variables:

1. Click on the collection name
2. Go to "Variables" tab
3. Update values as needed

### Step 3: Testing Workflow

1. **Start the server**: `npm run dev`

2. **Login**: Send the "Login" request
   - The token is automatically saved to collection variables via the post-response script

3. **Test other endpoints**: All car endpoints will use the saved token automatically

### Included Requests

- Health Check
- Login
- Get All Cars
- Get All Cars (with pagination)
- Get All Cars (with search)
- Get Car by ID
- Create Car
- Update Car
- Delete Car
- Upload CSV

### Alternative Testing Methods

You can also test using cURL:

**Linux/macOS:**

```bash
# Login
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"Admin@123"}'

# Get cars (replace <token> with actual token)
curl http://localhost:3000/cars \
  -H "Authorization: Bearer <token>"

# Create car
curl -X POST http://localhost:3000/cars \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"makeName":"Honda","modelName":"Civic","engineType":"Gas","bodyType":"Sedan"}'
```

**Windows (Command Prompt):**

```cmd
:: Login
curl -X POST http://localhost:3000/auth/login -H "Content-Type: application/json" -d "{\"email\":\"admin@example.com\",\"password\":\"Admin@123\"}"

:: Get cars (replace <token> with actual token)
curl http://localhost:3000/cars -H "Authorization: Bearer <token>"

:: Create car
curl -X POST http://localhost:3000/cars -H "Content-Type: application/json" -H "Authorization: Bearer <token>" -d "{\"makeName\":\"Honda\",\"modelName\":\"Civic\",\"engineType\":\"Gas\",\"bodyType\":\"Sedan\"}"
```

**Windows (PowerShell):**

```powershell
# Login
curl -X POST http://localhost:3000/auth/login `
  -H "Content-Type: application/json" `
  -d '{"email":"admin@example.com","password":"Admin@123"}'

# Get cars (replace <token> with actual token)
curl http://localhost:3000/cars `
  -H "Authorization: Bearer <token>"

# Create car
curl -X POST http://localhost:3000/cars `
  -H "Content-Type: application/json" `
  -H "Authorization: Bearer <token>" `
  -d '{"makeName":"Honda","modelName":"Civic","engineType":"Gas","bodyType":"Sedan"}'
```

---

## Validation Rules

### Required Fields

The following fields are mandatory for car creation:

- makeName
- modelName
- engineType
- bodyType

### Numeric Fields

The following fields must be numeric if provided (optional):

- engineCylinders
- engineSize
- engineHorsepowerHp
- engineHorsepowerRpm
- bodyDoors
- bodySeats

### Car Fields Reference

| Field               | Type   | Required | Description                               |
| ------------------- | ------ | -------- | ----------------------------------------- |
| makeName            | string | Yes      | Car manufacturer                          |
| modelName           | string | Yes      | Car model                                 |
| trimName            | string | No       | Trim level                                |
| trimDescription     | string | No       | Trim description                          |
| engineType          | string | Yes      | Engine type (Gas, Electric, Hybrid, etc.) |
| engineFuelType      | string | No       | Fuel type                                 |
| engineCylinders     | string | No       | Number of cylinders                       |
| engineSize          | number | No       | Engine displacement                       |
| engineHorsepowerHp  | number | No       | Horsepower                                |
| engineHorsepowerRpm | number | No       | RPM at peak horsepower                    |
| engineDriveType     | string | No       | Drive type (FWD, RWD, AWD)                |
| bodyType            | string | Yes      | Body style (Sedan, SUV, etc.)             |
| bodyDoors           | number | No       | Number of doors                           |
| bodySeats           | number | No       | Number of seats                           |

---

## Additional Features (Optional)

The following features are implemented as optional enhancements:

- Search and filter support for cars (by makeName, modelName, engineType, bodyType)
- Pagination support for listing cars (limit and offset parameters)
- Basic health endpoint for server status

---

## Not Implemented

The following features can be implemented for a production-grade setup:

| Feature                       | Description                                                             |
| ----------------------------- | ----------------------------------------------------------------------- |
| Refresh Tokens                | Token refresh mechanism for extended sessions without re-authentication |
| Role-based Access Control     | Granular permissions with roles and resource-based authorization        |
| Rate Limiting                 | Request throttling to prevent abuse and DDoS attacks                    |
| Swagger/OpenAPI Documentation | Interactive API documentation with schema definitions                   |
| Unit/Integration Tests        | Automated test suite with Jest/Vitest for code coverage                 |
| Production-grade Logging      | Winston/Morgan logging for requests, errors, and audit trails           |

---

## Assumptions

1. **Node.js Environment**: Users have Node.js version 18 or higher installed along with npm.

2. **Database Server**: Users have access to a MySQL or MariaDB server, either:
   - Installed locally on their machine
   - Running on a remote server
   - Using a managed database service (AWS RDS, PlanetScale, Aiven, etc.)

3. **API Testing**: Users have Postman installed for testing, or are familiar with alternative tools such as cURL, Insomnia, or browser-based REST clients.

4. **Basic Knowledge**: Users have basic understanding of:
   - Command line operations
   - Environment variables configuration
   - REST API concepts

5. **Network Access**: The server and database ports are accessible and not blocked by firewalls.

6. **Single Admin User**: The system seeds a single admin user on startup. Additional user management is not implemented.

7. **Development Focus**: This implementation prioritizes core functionality over production-grade security features.

---

## License

This project is created for the VOITH Backend Assessment Task.
