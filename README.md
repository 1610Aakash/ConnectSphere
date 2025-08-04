# 👥 Connect Sphere - Full Stack Web App

A professional community platform where users can register, log in, share posts, update their profile with bio and location, and explore a feed.

---

## 🚀 Live Demo

- 🔗 *Demo Link:* [https://connect-sphere-plc6.onrender.com]
  
---

## 🧰 Tech Stack Used

- *Frontend:* React.js, Tailwind CSS, React Router
- *Backend:* Node.js, Express.js
- *Database:* MongoDB Atlas
- *Authentication:* JWT (JSON Web Token)
- *Deployment:* Render (both frontend and backend)

---

## ⚙ Setup Instructions

### 📁 1. Clone the Repositories

🔧 2. Backend Setup

cd linkedin-clone-backend
npm install

✅ Create .env file

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

▶ Start the backend server

npm run dev

💻 3. Frontend Setup

cd linkedin-clone-frontend
npm install

✅ Create .env file

REACT_APP_BACKEND_URL=https://linkedin-clone-backend-9h3w.onrender.com/api

▶ Start the frontend

npm start

👥 Demo User Login
login - aakash16@gmail.com
password - 123456

🧩 Features
✅ Email/password registration & login

✅ JWT-based authentication with protected routes

✅ Add and view profile bio & location (editable with pencil icon)

✅ Post creation from /create-post page

✅ Home feed with latest posts

✅ View own posts on the profile page

✅ Responsive design using Tailwind CSS

✅ Frontend and backend hosted on Render

✅ Secure API endpoints using middleware

🗂 Folder Structure

linkedin-clone-frontend/
├── src/
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── api.js
│   └── App.js

linkedin-clone-backend/
├── models/
├── controllers/
├── routes/
├── middleware/
├── .env
└── server.js

📦 Deployment
Both the frontend and backend are deployed using Render.

Backend URL is set in the frontend via .env and accessed using REACT_APP_BACKEND_URL.
