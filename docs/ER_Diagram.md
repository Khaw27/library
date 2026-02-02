# ER-Diagram

The following diagram represents the relationship between Users, Books, and Transactions in the system.

```mermaid
erDiagram
    USER ||--o{ TRANSACTION : "makes"
    BOOK ||--o{ TRANSACTION : "included in"
    
    USER {
        ObjectId id PK
        string username
        string password
        string fullName
        string email
        string profilePicture
        string role "member | admin"
        date createdAt
        date updatedAt
    }
    
    BOOK {
        ObjectId id PK
        string title
        string author
        string description
        string category
        string imageUrl
        number quantity
        date createdAt
        date updatedAt
    }
    
    TRANSACTION {
        ObjectId id PK
        ObjectId user_id FK
        ObjectId book_id FK
        date borrow_date
        date due_date
        date return_date
        string status "borrowed | returned"
        number fine
        date createdAt
        date updatedAt
    }
```
