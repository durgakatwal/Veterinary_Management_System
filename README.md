# Veterinary Clinic Management System

A complete backend system for managing veterinary clinic operations built with Node.js, Express, PostgreSQL, and Sequelize ORM.

## Features

- **Pet Management**: Complete CRUD operations for pets
- **RESTful API**: Clean and structured endpoints
- **PostgreSQL Database**: Reliable data storage
- **Sequelize ORM**: Database modeling and operations
- **Error Handling**: Comprehensive error management

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: PostgreSQL
- **ORM**: Sequelize
- **Environment**: dotenv

## Installation

### Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### Step-by-Step Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/durgakatwal/Veterinary_Management_System.git
   cd veterinary-clinic-backend
   Install dependencies
   ```

bash
npm install
Environment Setup

bash

# Copy environment template

cp .env.example .env
Edit the .env file with your database credentials:

env
DB_NAME=vet_clinic
DB_USER=postgres
DB_PASSWORD=your_actual_password
DB_HOST=localhost
DB_PORT=5432
PORT=5000
NODE_ENV=development
Create Database

bash

# Development mode

npm run dev

# Or production mode

npm start
API Endpoints
Pets
POST /pets - Create new pet

GET /pets - Get all pets

GET /pets/:id - Get pet by ID

PUT /pets/:id - Update pet

DELETE /pets/:id - Delete pet

Example Request
http
POST http://localhost:5000/api/pets
Content-Type: application/json

{
"name": "Buddy",
"species": "Dog",
"breed": "Golden Retriever",
"age": 3,
"weight": 25.5,
"ownerName": "John Doe",
"ownerPhone": "123-456-7890",
"medicalHistory": "Vaccinated"
}
Database Schema
Pets Table
id (Primary Key, Auto Increment)

name (String, Required)

species (String, Required)

breed (String)

age (Integer)

weight (Float)

ownerName (String, Required)

ownerPhone (String, Required)

medicalHistory (Text)

createdAt (Timestamp)

updatedAt (Timestamp)

Project Structure
text
veterinary-clinic-backend/
├── src/
│ ├── config/
│ │ └── database.js # Database configuration
│ ├── handlers/
│ │ ├── index.js # Route aggregator
│ │ └── pet.js # Pet routes
│ ├── models/
│ │ └── pet.js # Pet model
│ ├── services/
│ │ └── pet.js # Business logic
│ └── index.js # Main server file
├── .env.example # Environment template
├── .gitignore # Git ignore rules
├── api.http # API testing requests
├── package.json # Dependencies
└── README.md # This file
Running the Server
bash

# Development mode with auto-restart

npm run dev

# Production mode

npm start
Server will run on: http://localhost:5000
