# Trello-like Project Management Backend

This project is a Node.js REST API for a Trello-like project management application.
The focus of this project is backend architecture, database design, and clean REST APIs.

---

## 🚀 Features

- User registration and authentication (JWT based)
- Free and Premium account types
- Free account limited to 10 boards
- Boards → Lists → Cards hierarchy
- Card ordering and movement (within list & across lists)
- Card due dates
- File attachments for cards
- Secure APIs with authentication middleware

---

## 🛠️ Tech Stack

### Backend

- Node.js
- Express.js
- MySQL
- Sequelize ORM
- JWT Authentication
- bcrypt
- Multer (file uploads)

### Tools

- Postman
- MySQL Workbench

---

## 📂 Project Structure

src/
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
└── app.js

---

## 🔑 API Endpoints

### Auth

- POST `/api/auth/register`
- POST `/api/auth/login`

### Boards

- POST `/api/boards`
- GET `/api/boards`

### Lists

- POST `/api/lists`
- GET `/api/lists/board/:boardId`

### Cards

- POST `/api/cards`
- GET `/api/cards/list/:listId`
- PUT `/api/cards/:cardId/move`

### Attachments

- POST `/api/attachments/:cardId`
- GET `/api/attachments/:cardId`

---

## ▶️ How to Run

```bash
npm install
npm run dev

Make sure MySQL is running and .env is configured.

🧠 Design Decisions

Used Sequelize ORM for structured models and relations

Clean MVC architecture

Business logic separated from controllers

Position-based ordering for lists and cards

JWT middleware for route protection

📝 Note

Frontend is intentionally kept minimal to emphasize backend logic,
database schema, and API design.
```
