# POST API Test Manual
## User Management System

This manual covers step-by-step testing for all **POST** endpoints using **Postman** and **cURL**.

---

## Prerequisites

Before testing, make sure:

1. **MongoDB** is running locally (or your `MONGO_URI` in `.env` points to a live database).
2. The server is started:

```bash
cd backend
npm start
```

3. Server is reachable at: `http://localhost:5000`

4. (Optional) Import the Postman collection:
   - File: `backend/postman/User_Management_System.postman_collection.json`
   - Postman → **Import** → select the file

---

## Base URL

```
http://localhost:5000
```

---

## Standard Response Format

### Success

```json
{
  "success": true,
  "message": "Some message",
  "data": {}
}
```

### Error

```json
{
  "success": false,
  "message": "Error description"
}
```

---

# 1. POST /api/auth/register

Register a new user account.

| Property | Value |
|----------|-------|
| **URL** | `http://localhost:5000/api/auth/register` |
| **Method** | `POST` |
| **Auth Required** | No |
| **Content-Type** | `application/json` |

---

## Request Body Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `name` | String | Yes | User's full name |
| `email` | String | Yes | Must be unique |
| `password` | String | Yes | Minimum 6 characters |
| `role` | String | No | `admin` or `user` (default: `user`) |

---

## Test Case 1.1 — Register Regular User (Success)

### Request Body

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "user"
}
```

### Postman Steps

1. Open Postman → **New Request**
2. Set method to **POST**
3. URL: `http://localhost:5000/api/auth/register`
4. Go to **Headers** tab → Add:
   - Key: `Content-Type` → Value: `application/json`
5. Go to **Body** tab → Select **raw** → Choose **JSON**
6. Paste the request body above
7. Click **Send**

### cURL

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "user"
  }'
```

### Expected Response

- **Status Code:** `201 Created`

```json
{
  "success": true,
  "message": "User Created",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "665f1a2b3c4d5e6f7a8b9c0d",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    }
  }
}
```

### What to Verify

- [ ] Status code is `201`
- [ ] `success` is `true`
- [ ] `message` is `"User Created"`
- [ ] `data.token` is returned (JWT string)
- [ ] `data.user.role` is `"user"`
- [ ] Password is **not** returned in the response

---

## Test Case 1.2 — Register Admin User (Success)

### Request Body

```json
{
  "name": "Admin User",
  "email": "admin@example.com",
  "password": "admin123",
  "role": "admin"
}
```

### Postman Steps

Same as Test Case 1.1, but use the admin request body above.

### cURL

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@example.com",
    "password": "admin123",
    "role": "admin"
  }'
```

### Expected Response

- **Status Code:** `201 Created`
- `data.user.role` should be `"admin"`

---

## Test Case 1.3 — Register Without Role (Default Role)

### Request Body

```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "password": "password123"
}
```

### Expected Response

- **Status Code:** `201 Created`
- `data.user.role` should default to `"user"`

---

## Test Case 1.4 — Missing Required Fields (Error)

### Request Body

```json
{
  "email": "test@example.com"
}
```

### Expected Response

- **Status Code:** `400 Bad Request`

```json
{
  "success": false,
  "message": "Name, email, and password are required"
}
```

---

## Test Case 1.5 — Password Too Short (Error)

### Request Body

```json
{
  "name": "Test User",
  "email": "short@example.com",
  "password": "12345"
}
```

### Expected Response

- **Status Code:** `400 Bad Request`

```json
{
  "success": false,
  "message": "Password must be at least 6 characters"
}
```

---

## Test Case 1.6 — Duplicate Email (Error)

Run Test Case 1.1 first, then send the **same request again**.

### Expected Response

- **Status Code:** `400 Bad Request`

```json
{
  "success": false,
  "message": "Email already exists"
}
```

---

# 2. POST /api/auth/login

Authenticate an existing user and receive a JWT token.

| Property | Value |
|----------|-------|
| **URL** | `http://localhost:5000/api/auth/login` |
| **Method** | `POST` |
| **Auth Required** | No |
| **Content-Type** | `application/json` |

---

## Request Body Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `email` | String | Yes | Registered email |
| `password` | String | Yes | User's password |

---

## Test Case 2.1 — Login Regular User (Success)

> **Note:** Register the user first using Test Case 1.1.

### Request Body

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Postman Steps

1. Open Postman → **New Request**
2. Set method to **POST**
3. URL: `http://localhost:5000/api/auth/login`
4. **Headers:** `Content-Type: application/json`
5. **Body** → raw → JSON → paste request body
6. Click **Send**

### cURL

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Expected Response

- **Status Code:** `200 OK`

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "665f1a2b3c4d5e6f7a8b9c0d",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    }
  }
}
```

### What to Verify

- [ ] Status code is `200`
- [ ] `success` is `true`
- [ ] `message` is `"Login successful"`
- [ ] JWT `token` is returned
- [ ] User details match the registered account

---

## Test Case 2.2 — Login Admin User (Success)

> **Note:** Register admin first using Test Case 1.2.

### Request Body

```json
{
  "email": "admin@example.com",
  "password": "admin123"
}
```

### Expected Response

- **Status Code:** `200 OK`
- `data.user.role` should be `"admin"`

---

## Test Case 2.3 — Missing Email or Password (Error)

### Request Body

```json
{
  "email": "john@example.com"
}
```

### Expected Response

- **Status Code:** `400 Bad Request`

```json
{
  "success": false,
  "message": "Email and password are required"
}
```

---

## Test Case 2.4 — Wrong Email (Error)

### Request Body

```json
{
  "email": "wrong@example.com",
  "password": "password123"
}
```

### Expected Response

- **Status Code:** `401 Unauthorized`

```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

---

## Test Case 2.5 — Wrong Password (Error)

### Request Body

```json
{
  "email": "john@example.com",
  "password": "wrongpassword"
}
```

### Expected Response

- **Status Code:** `401 Unauthorized`

```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

---

# 3. Using the Token After Login

After a successful register or login, copy the `token` from `data.token`.

Use it in the **Authorization** header for protected routes:

```
Authorization: Bearer <your_token_here>
```

### Postman Setup

1. Open any protected request (e.g. **Get All Users**)
2. Go to **Authorization** tab
3. Type: **Bearer Token**
4. Paste your token
5. Click **Send**

**OR** set a collection variable:

1. Click the collection name → **Variables**
2. Set `token` = your JWT value
3. Set `userId` = the `id` from login/register response
4. Requests using `{{token}}` and `{{userId}}` will work automatically

### cURL Example (Protected Route)

```bash
curl -X GET http://localhost:5000/api/users \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

---

# 4. Recommended Test Order

Run tests in this order for a clean flow:

| Step | Test | Endpoint |
|------|------|----------|
| 1 | Register regular user | `POST /api/auth/register` |
| 2 | Register admin user | `POST /api/auth/register` |
| 3 | Login regular user | `POST /api/auth/login` |
| 4 | Login admin user | `POST /api/auth/login` |
| 5 | Test duplicate email error | `POST /api/auth/register` |
| 6 | Test short password error | `POST /api/auth/register` |
| 7 | Test wrong password login | `POST /api/auth/login` |
| 8 | Use token on GET /api/users | `GET /api/users` (admin token) |

---

# 5. Quick Reference — All POST Endpoints

| # | Endpoint | Purpose | Success Code |
|---|----------|---------|--------------|
| 1 | `POST /api/auth/register` | Create new user | `201` |
| 2 | `POST /api/auth/login` | Authenticate user | `200` |

---

# 6. Troubleshooting

| Problem | Possible Cause | Fix |
|---------|----------------|-----|
| Connection refused | Server not running | Run `npm start` in `backend/` |
| MongoDB connection error | MongoDB not running | Start MongoDB service |
| `Email already exists` | User already registered | Use a different email or delete user from DB |
| `Unauthorized` on protected routes | Missing/invalid token | Login again and copy fresh token |
| Empty response | Wrong URL or port | Check `.env` PORT and use `http://localhost:5000` |

---

# 7. JWT Token Details

| Property | Value |
|----------|-------|
| **Payload** | `{ id, role }` |
| **Expiry** | 1 day |
| **Header Format** | `Authorization: Bearer <token>` |

Decode your token at [jwt.io](https://jwt.io) to verify payload contains `id` and `role`.
