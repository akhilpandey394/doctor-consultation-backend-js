# 🩺 Doctor Consultation Backend API

A production-style RESTful backend built with **Node.js**, **Express.js**, **PostgreSQL**, and **Prisma ORM** for a Doctor-Patient Consultation Platform.

This project demonstrates backend architecture, authentication, authorization, database design, business logic implementation, and clean code organization.

---

## 🚀 Features

### Authentication
- User Registration
- User Login
- JWT Authentication
- Password Hashing (bcrypt)
- Protected Routes

### Doctor Module
- View all doctors
- View doctor by ID

### Consultation Module
- Create Consultation
- View Consultation
- Update Consultation Status
- Role-based Access Control

### Chat Module
- Send Messages
- Retrieve Messages
- Chronological Message Ordering

### Error Handling
- Centralized Error Middleware
- Custom Error Class
- Proper HTTP Status Codes
- Meaningful Error Responses

### Validation
- Required Fields Validation
- Duplicate Email Validation
- Invalid Consultation Validation
- Unauthorized Access Handling

---

# 🏗️ Project Architecture

```
Client
   │
   ▼
Routes
   │
   ▼
Controllers
   │
   ▼
Services
   │
   ▼
Repositories
   │
   ▼
Prisma ORM
   │
   ▼
PostgreSQL
```

---

# 📂 Project Structure

```
doctor-consultation-backend-js
│
├── prisma
│   ├── migrations
│   └── schema.prisma
│
├── postman
│
├── src
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── repositories
│   ├── routes
│   ├── services
│   ├── utils
│   ├── app.js
│   └── server.js
│
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

# ⚙️ Tech Stack

| Technology | Purpose |
|------------|----------|
| Node.js | Runtime |
| Express.js | Web Framework |
| PostgreSQL | Database |
| Prisma ORM | Database ORM |
| JWT | Authentication |
| bcrypt | Password Hashing |
| dotenv | Environment Variables |
| Postman | API Testing |

---

# 🗄 Database Schema

## User

| Field | Type |
|--------|------|
| id | Int |
| name | String |
| email | String |
| password | String |
| role | PATIENT / DOCTOR |

---

## Doctor

| Field | Type |
|--------|------|
| id | Int |
| name | String |
| specialization | String |
| experience | Int |

---

## Consultation

| Field | Type |
|--------|------|
| id | Int |
| patientId | Int |
| doctorId | Int |
| status | Pending / Active / Completed |
| createdAt | DateTime |

---

## Message

| Field | Type |
|--------|------|
| id | Int |
| consultationId | Int |
| senderId | Int |
| message | String |
| createdAt | DateTime |

---

# 🔐 Authentication

JWT Token is required for all protected APIs.

Example:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

---

# 📌 API Endpoints

## Authentication

| Method | Endpoint |
|----------|----------------|
| POST | /auth/register |
| POST | /auth/login |
| GET | /auth/profile |

---

## Doctors

| Method | Endpoint |
|----------|----------------|
| GET | /doctors |
| GET | /doctors/:id |

---

## Consultation

| Method | Endpoint |
|----------|-------------------------------|
| POST | /consultations |
| GET | /consultations |
| GET | /consultations/:id |
| PATCH | /consultations/:id/status |

---

## Messages

| Method | Endpoint |
|----------|--------------------------------|
| POST | /consultations/:id/messages |
| GET | /consultations/:id/messages |

---

# 🛠 Installation

Clone the repository

```bash
git clone https://github.com/akhilpandey394/doctor-consultation-backend-js.git
```

Move into project

```bash
cd doctor-consultation-backend-js
```

Install dependencies

```bash
npm install
```

---

# Environment Variables

Create a `.env` file

```env
PORT=5000

DATABASE_URL="postgresql://postgres:password@localhost:5432/doctor_consultation"

JWT_SECRET=your_secret_key
```

---

# Prisma

Generate Prisma Client

```bash
npx prisma generate
```

Run Migrations

```bash
npx prisma migrate dev
```

---

# Run Project

Development

```bash
npm run dev
```

Production

```bash
npm start
```

---

# 🧪 API Testing

This project includes a Postman Collection.

Import the collection from:

```
postman/
```

---

# 🔒 Security Features

- Password Hashing
- JWT Authentication
- Protected Routes
- Role-based Authorization
- Input Validation
- Environment Variables
- Centralized Error Handling

---

# 📸 Sample Response

```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Akhilesh Pandey",
    "email": "akhileshpandey394@gmail.com",
    "role": "PATIENT"
  }
}
```

---

# 🎯 Assignment Requirements Covered

- JWT Authentication ✅
- PostgreSQL Database ✅
- Prisma ORM ✅
- User Registration/Login ✅
- Doctor APIs ✅
- Consultation APIs ✅
- Chat APIs ✅
- Error Handling ✅
- Validation ✅
- Clean Folder Structure ✅
- Postman Collection ✅
- README Documentation ✅

---

# 🚀 Future Improvements

- Swagger Documentation
- Docker Support
- Socket.IO Real-time Chat
- File Uploads
- Email Notifications
- Rate Limiting
- Unit Testing (Jest)
- CI/CD Pipeline
- Redis Caching

---

# 👨‍💻 Author

**Akhilesh Pandey**

Backend Developer

GitHub: https://github.com/akhilpandey394

---

# ⭐ Support

If you found this project useful, consider giving it a ⭐ on GitHub.
