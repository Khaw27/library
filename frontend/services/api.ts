import AsyncStorage from '@react-native-async-storage/async-storage';

const API_URL = 'http://172.29.60.83:3000'; // Actual Wi-Fi IP for Expo Go

const handleResponse = async (response: Response) => {
    const data = await response.json();
    if (!response.ok) {
        throw { response: { data } };
    }
    return { data };
};

// Auth
export const register = (userData: any) =>
    fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
    }).then(handleResponse);

export const login = (credentials: any) =>
    fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
    }).then(handleResponse);

export const getUsers = () =>
    fetch(`${API_URL}/users`).then(handleResponse);

export const updateUser = (id: string, userData: any) =>
    fetch(`${API_URL}/users/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
    }).then(handleResponse);

export const deleteUser = (id: string) =>
    fetch(`${API_URL}/users/${id}`, {
        method: 'DELETE',
    }).then(handleResponse);

// Books
export const getBooks = () =>
    fetch(`${API_URL}/books`).then(handleResponse);

export const getBookDetails = (id: string) =>
    fetch(`${API_URL}/books/${id}`).then(handleResponse);

export const addBook = (bookData: any) =>
    fetch(`${API_URL}/books`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookData),
    }).then(handleResponse);

export const updateBook = (id: string, bookData: any) =>
    fetch(`${API_URL}/books/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookData),
    }).then(handleResponse);

export const deleteBook = (id: string) =>
    fetch(`${API_URL}/books/${id}`, {
        method: 'DELETE',
    }).then(handleResponse);

// Transactions
export const borrowBook = (borrowData: { user_id: string; book_id: string }) =>
    fetch(`${API_URL}/borrow`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(borrowData),
    }).then(handleResponse);

export const returnBook = (transaction_id: string) =>
    fetch(`${API_URL}/return`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transaction_id }),
    }).then(handleResponse);

export const getHistory = (user_id: string) =>
    fetch(`${API_URL}/history/${user_id}`).then(handleResponse);

export const getAdminBorrowedBooks = () =>
    fetch(`${API_URL}/admin/borrowed-books`).then(handleResponse);

export const getOverdueBooks = () =>
    fetch(`${API_URL}/admin/overdue`).then(handleResponse);

export const updateTransaction = (id: string, data: any) =>
    fetch(`${API_URL}/admin/transactions/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    }).then(handleResponse);

export const deleteTransaction = (id: string) =>
    fetch(`${API_URL}/admin/transactions/${id}`, {
        method: 'DELETE',
    }).then(handleResponse);

// Storage helpers
export const saveUser = async (user: any) => {
    await AsyncStorage.setItem('user', JSON.stringify(user));
};

export const getUser = async () => {
    const user = await AsyncStorage.getItem('user');
    return user ? JSON.parse(user) : null;
};

export const logout = async () => {
    await AsyncStorage.removeItem('user');
};
