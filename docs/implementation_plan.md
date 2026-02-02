# Implementation Plan - Strict Role Separation

This plan ensures that the system strictly separates functionalities between Members (Users) and Admins as per the latest requirements.

## User Review Required

> [!IMPORTANT]
> - **Navigation**: We will implement specific layouts for Members and Admins to ensure they only see what they are authorized to see.
> - **Borrowed vs History**: For members, we will split the view into "Currently Borrowed" (with due dates) and "Complete History".

## Proposed Changes

### Member Module (ผู้ใช้งาน)

- [x] **Search & View Books**: Refine `books.tsx` and `book-details.tsx` for better search.
- [x] **Borrowing**: Ensure borrowing logic check availability.
- [NEW] **My Borrowed Books**: A new screen `active-borrows.tsx` focusing on current books and due dates.
- [x] **History**: `history.tsx` will show all past records.
- [x] **Profile**: `profile.tsx` with name and photo editing.

### Admin Module (ผู้ดูแลระบบ)

- [x] **Book CRUD**: `manage-books.tsx` and `add-book.tsx` for full control.
- [x] **Manage Users**: `users.tsx` to view and manage members.
- [MODIFY] **Manage Transactions**: `borrowed-list.tsx` will be renamed/updated to `manage-transactions.tsx` to allow record editing/deletion.
- [x] **Overdue & Fines**: `overdue.tsx` for tracking late books and fees.

## Verification Plan

### Manual Verification
- Login as Member:
    - Search for a book.
    - Borrow it.
    - View "My Borrowed Books" to see the due date.
    - Check "History".
    - Edit profile photo.
- Login as Admin:
    - Edit a book's quantity.
    - Delete a user.
    - View overdue books.
    - Edit/Delete a transaction record.
