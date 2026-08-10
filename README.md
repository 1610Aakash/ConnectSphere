<<<<<<< HEAD
# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
=======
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
>>>>>>> 1ef234bfeccae3c714469ed65547dda8539e2085
