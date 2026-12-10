# Attendance Management System

A full-stack web application designed to simplify attendance management by providing a centralized platform to manage students, teachers, users, and attendance records.

## 🚀 Live Demo

- **Frontend:** https://attendance-maanagement.netlify.app
- **Backend:** https://attendance-management-api-qr78.onrender.com

## ✨ Features

- User authentication with JWT.
- Secure password hashing using bcrypt.
- Student management.
- Teacher management.
- User management.
- Attendance record management.
- MongoDB database integration.
- REST API integration between frontend and backend.
- Responsive user interface.
- Server-state management using TanStack Query.

## 🛠️ Technologies Used

**Frontend**
- React.js
- Vite
- Tailwind CSS
- Axios
- TanStack Query
- React Router

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- dotenv

## 📁 Project Structure

```text
attendance-management/
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   └── package.json
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/akashsivak/attendance-management.git
cd attendance-management
```

### 2. Backend setup

```bash
cd server
npm install
```

Create a `.env` file in the server directory and configure your database connection and authentication secret using the variable names expected by your code.

Example:

```env
PORT=5000
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm start
```

### 3. Frontend setup

Open another terminal:

```bash
cd client
npm install
```

Configure the frontend API URL according to your Axios configuration.

Start the frontend:

```bash
npm run dev
```

## 🌐 Deployment

The application is deployed using:

- **Frontend:** Netlify
- **Backend:** Render
- **Database:** MongoDB Atlas

## 🔒 Security

- Password hashing with bcrypt.
- JWT-based authentication.
- Environment variables for sensitive configuration.
- Backend API communication with the database.

## 🎯 Project Objective

This project was developed to gain practical experience in full-stack web development, including building REST APIs, implementing authentication, managing MongoDB data, connecting frontend and backend applications, and deploying a full-stack application.

## 👨‍💻 Developer

**Akash S.**

GitHub: https://github.com/akashsivak

---

If you find this project useful, feel free to ⭐ the repository!
