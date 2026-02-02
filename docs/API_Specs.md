# API Specifications

Base URL: `http://localhost:3000`

## 1. Authentication

### Register
* **Endpoint:** `/register`
* **Method:** `POST`
* **Body:**
  ```json
  {
    "username": "string",
    "password": "string",
    "role": "string (optional, default: member)",
    "fullName": "string (optional)",
    "email": "string (optional)"
  }
  ```
* **Response (201):** `{"message": "User registered successfully", "user": {...}}`

### Login
* **Endpoint:** `/login`
* **Method:** `POST`
* **Body:** `{"username": "string", "password": "string"}`
* **Response (200):** `{"message": "Login successful", "user": {"_id": "...", "role": "..."}}`

---

## 2. Books Management

### Get All Books
* **Endpoint:** `/books`
* **Method:** `GET`
* **Response (200):** `[{"_id": "...", "title": "...", "status_text": "Available", ...}]`

### Get Book Details
* **Endpoint:** `/books/:id`
* **Method:** `GET`
* **Response (200):** `{"_id": "...", "title": "...", "description": "...", ...}`

### Create Book (Admin)
* **Endpoint:** `/books`
* **Method:** `POST`
* **Body:** `{"title": "...", "author": "...", "quantity": number, ...}`
* **Response (201):** `Book Object`

---

## 3. Transactions

### Borrow Book
* **Endpoint:** `/borrow`
* **Method:** `POST`
* **Body:** `{"user_id": "...", "book_id": "..."}`
* **Response (201):** `{"message": "Borrow successful", "transaction": {...}}`

### Return Book
* **Endpoint:** `/return`
* **Method:** `POST`
* **Body:** `{"transaction_id": "..."}`
* **Response (200):** `{"message": "Return successful", "transaction": {...}}`

### User History
* **Endpoint:** `/history/:user_id`
* **Method:** `GET`
* **Response (200):** `[Transaction Objects with Populated Book]`

---

## 4. Admin Operations

### Get All Overdue Books
* **Endpoint:** `/admin/overdue`
* **Method:** `GET`
* **Response (200):** `[Overdue Transaction Objects with current_fine]`
