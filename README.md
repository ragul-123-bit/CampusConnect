# CampusConnect 🛍️

**A Student-Focused Campus E-Commerce Platform**

CampusConnect is a full-stack e-commerce web application designed as a student-friendly marketplace for browsing and purchasing essential college products.

## ✨ Features

- User Registration and Login
- Secure Password Hashing
- JWT-Based Authentication
- Product Search
- Category-Based Filtering
- Product Details
- Add to Cart and Remove from Cart
- Shopping Cart Total Calculation
- Responsive User Interface

## 🛠️ Technologies Used

**Frontend**
- HTML
- CSS
- JavaScript
- React.js
- Vite

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB Atlas
- Mongoose

**Authentication**
- bcryptjs
- JSON Web Token (JWT)

## 📁 Project Structure

```text
CampusConnect/
├── backend/
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   └── authRoutes.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
├── .gitignore
└── README.md
```

## 🚀 How to Run the Project

### Prerequisites
- Node.js
- npm
- MongoDB Atlas account

### 1. Clone the Repository

```bash
git clone https://github.com/ragul-123-bit/CampusConnect.git
cd CampusConnect
```

### 2. Start the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
```

Start the backend:

```bash
npx nodemon server.js
```

### 3. Start the Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL:

http://localhost:5173/

## 🔐 Security Notes

- Passwords are hashed before being stored in MongoDB.
- JWT is used for user authentication.
- Environment variables are excluded from Git using `.gitignore`.
- Never upload your actual `.env` file or database credentials.

## 📌 Project Scope

This is an educational full-stack mini-project. The sample product catalogue is currently maintained in the frontend, and cart data is managed on the client side.

## 👨‍💻 Developer

**Ragul R**

B.Tech – Computer Science and Engineering (Artificial Intelligence and Machine Learning)

Sri Sairam Engineering College

---

*Built as a Full-Stack Web Development Internship Project.*