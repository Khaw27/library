# Walkthrough - Library System (Strict Role Separation)

The system now offers a clearly defined experience tailored for two distinct roles: **Member** and **Admin**.

## 👤 Member Experience (ผู้ใช้งาน)
Members focus on exploring the library and managing their personal borrowing activities.

1.  **Search & Explore**: Real-time search by title or author to find books quickly.
2.  **Borrowing**: Easy borrowing flow with automatic availability checks.
3.  **Active Borrows**: A dedicated screen to see currently borrowed books and their **due dates**.
4.  **Borrow History**: View a complete log of all books returned in the past.
5.  **Profile Management**: Update personal info and profile picture.

## 💼 Admin Experience (ผู้ดูแลระบบ)
Administrators have full oversight and management capabilities.

1.  **Inventory Control**: Full CRUD (Create, Read, Update, Delete) for books.
2.  **Transaction Management**: View, Edit, or **Delete** any borrow/return record in the system.
3.  **User Management**: Monitor all members and remove accounts if necessary.
4.  **Fines Oversight**: Access a specialized dashboard for overdue books and automated fine calculations.

## 🛠️ Infrastructure & Data
- **Documentation**: All required design docs (ERD, Data Dictionary, API Specs) have been updated.
- **Verification**: 10 core unit tests passed successfully.
- **Deployment**: Ready to run via `docker-compose up`.

---
✨ **System is now fully aligned with the assignment requirements!**
