# Data Dictionary

This document describes the structure and fields of each collection in the database.

## 1. User Collection (Users)
Stores information about registered members and administrators.

| Field | Type | Description | Constraints |
| :--- | :--- | :--- | :--- |
| `_id` | ObjectId | Unique identifier | Primary Key |
| `username` | String | Account unique name | Unique, Required |
| `password` | String | Account password | Required |
| `fullName` | String | Full name of the user | Optional |
| `email` | String | Email address | Optional |
| `profilePicture`| String | Base64 or URL of photo | Optional |
| `role` | String | User permission level | Enum: ['member', 'admin'], default: 'member' |
| `createdAt` | Date | Timestamp of account creation | Auto-generated |
| `updatedAt` | Date | Timestamp of last update | Auto-generated |

## 2. Book Collection (Books)
Stores information about the books in the library.

| Field | Type | Description | Constraints |
| :--- | :--- | :--- | :--- |
| `_id` | ObjectId | Unique identifier | Primary Key |
| `title` | String | Title of the book | Required |
| `author` | String | Author of the book | Required |
| `description` | String | Summary of the book | Optional |
| `category` | String | Genre or category | Default: 'General' |
| `imageUrl` | String | Link to book cover image | Optional |
| `quantity` | Number | Number of copies available | Required, Min: 0 |
| `createdAt` | Date | Timestamp of record creation | Auto-generated |
| `updatedAt` | Date | Timestamp of last update | Auto-generated |

## 3. Transaction Collection (Transactions)
Logs all borrowing and returning activities.

| Field | Type | Description | Constraints |
| :--- | :--- | :--- | :--- |
| `_id` | ObjectId | Unique identifier | Primary Key |
| `user_id` | ObjectId | Reference to the user | Foreign Key (User), Required |
| `book_id` | ObjectId | Reference to the book | Foreign Key (Book), Required |
| `borrow_date` | Date | Date book was borrowed | Default: now |
| `due_date` | Date | Expected return date | Required |
| `return_date` | Date | Actual date of return | Default: null |
| `status` | String | Current status | Enum: ['borrowed', 'returned'] |
| `fine` | Number | Calculated late fee | Default: 0 |
| `createdAt` | Date | Timestamp of record creation | Auto-generated |
| `updatedAt` | Date | Timestamp of last update | Auto-generated |
