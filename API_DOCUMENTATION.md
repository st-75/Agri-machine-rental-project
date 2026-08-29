# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require JWT token in header:
```
Authorization: Bearer <token>
```

---

## 📝 Auth Endpoints

### Register User
**POST** `/auth/register`

Request body:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

Response:
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGc...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

---

### Login User
**POST** `/auth/login`

Request body:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

Response:
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGc...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

---

## 🚜 Machinery Endpoints

### Get All Available Machinery
**GET** `/machinery`

Query parameters:
- `categoryId` (optional): Filter by category

Response:
```json
{
  "success": true,
  "message": "Machinery list fetched successfully",
  "count": 5,
  "machinery": [
    {
      "id": 1,
      "name": "Tractor XYZ",
      "description": "Good condition",
      "rentPerHour": 500,
      "imagePath": "/uploads/image.jpg",
      "isAvailable": true,
      "Category": { "id": 1, "name": "Tractor" },
      "owner": {
        "id": 2,
        "name": "Owner Name",
        "email": "owner@example.com"
      }
    }
  ]
}
```

---

### Get Machinery Count
**GET** `/machinery/count`

Response:
```json
{
  "success": true,
  "message": "Available machinery count fetched",
  "totalAvailable": 15
}
```

---

### Get Machinery by Category
**GET** `/machinery/category/:categoryId`

Response:
```json
{
  "success": true,
  "count": 3,
  "machinery": [...]
}
```

---

### Get All Categories
**GET** `/machinery/categories`

Response:
```json
{
  "success": true,
  "categories": [
    { "id": 1, "name": "Tractor" },
    { "id": 2, "name": "Harvester" },
    { "id": 3, "name": "Cultivator" }
  ]
}
```

---

### Add New Machinery (Protected)
**POST** `/machinery`

Headers:
```
Authorization: Bearer <token>
Content-Type: multipart/form-data
```

Form data:
- `name` (string, required)
- `description` (string, optional)
- `categoryId` (number, required)
- `rentPerHour` (decimal, required)
- `image` (file, optional) - max 5MB

Response:
```json
{
  "success": true,
  "message": "Machinery added successfully",
  "machinery": { ... }
}
```

---

## 🏠 Rental Endpoints

### Create Rental (Protected)
**POST** `/rentals`

Headers:
```
Authorization: Bearer <token>
```

Request body:
```json
{
  "machineryId": 1,
  "startTime": "2024-03-01T10:00:00",
  "endTime": "2024-03-01T15:00:00"
}
```

Response:
```json
{
  "success": true,
  "message": "Rental created successfully",
  "rental": {
    "id": 1,
    "machineryId": 1,
    "renterId": 1,
    "startTime": "2024-03-01T10:00:00",
    "endTime": "2024-03-01T15:00:00",
    "totalHours": 5,
    "totalCost": 2500,
    "status": "Active",
    "renter": { ... },
    "Machinery": { ... }
  }
}
```

---

### Get User's Rentals (Protected)
**GET** `/rentals`

Headers:
```
Authorization: Bearer <token>
```

Response:
```json
{
  "success": true,
  "message": "User rentals fetched successfully",
  "rentals": [
    {
      "id": 1,
      "status": "Active",
      "totalCost": 2500,
      ...
    }
  ]
}
```

---

### Complete Rental (Protected)
**PUT** `/rentals/complete/:rentalId`

Headers:
```
Authorization: Bearer <token>
```

Response:
```json
{
  "success": true,
  "message": "Rental completed successfully",
  "rental": { ... }
}
```

---

## ✅ Health Check

### Server Status
**GET** `/health`

Response:
```json
{
  "success": true,
  "message": "Server is running"
}
```

---

## 🔴 Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Please provide all required fields"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Invalid or expired token"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Machinery not found"
}
```

### 500 Server Error
```json
{
  "success": false,
  "message": "Error adding machinery",
  "error": "Error details..."
}
```

---

## 📋 Category List

Default categories created in database:
1. Tractor
2. Harvester
3. Cultivator
4. Plough
5. Seeder
6. Sprayer
7. Thresher
8. Baler

---

## 🧪 Using Postman or cURL

### Example cURL Commands

**Register:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name":"John",
    "email":"john@example.com",
    "password":"password123",
    "confirmPassword":"password123"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email":"john@example.com",
    "password":"password123"
  }'
```

**Get Machinery (copy token from auth response):**
```bash
curl -X GET http://localhost:5000/api/machinery \
  -H "Authorization: Bearer <your_token>"
```

---

## 🔐 Token Management

1. **Get Token:** Register or Login
2. **Store Token:** localStorage in frontend
3. **Use Token:** Include in Authorization header
4. **Refresh:** Token expires in 7 days, re-login required
5. **Remove Token:** Clear localStorage on logout

---

**Last Updated:** March 2024
