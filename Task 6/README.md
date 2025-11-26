# Task 6: Database Integration and User Authentication

A modern, secure web application featuring MongoDB database integration, JWT-based user authentication, and protected API endpoints.

## 🌟 Features

- ✅ **User Registration & Login** with JWT authentication
- ✅ **Password Hashing** using bcrypt for security
- ✅ **MongoDB Integration** for data persistence
- ✅ **Protected API Endpoints** with authorization middleware
- ✅ **Form Data Management** (Create, Read, Delete)
- ✅ **Modern UI** with glassmorphism and smooth animations
- ✅ **Responsive Design** for all screen sizes
- ✅ **Input Validation** on both client and server side

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **express-validator** - Input validation

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling with modern effects
- **Vanilla JavaScript** - Client-side logic
- **Google Fonts (Inter)** - Typography

## 📋 Prerequisites

Before running this application, make sure you have:

- **Node.js** (v14 or higher) installed
- **MongoDB** installed and running locally, OR
- **MongoDB Atlas** account (free tier available)

## 🚀 Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure MongoDB

**Option A: Local MongoDB**
- Make sure MongoDB is installed and running on your machine
- The default connection string in `.env` is: `mongodb://localhost:27017/task6_auth_db`

**Option B: MongoDB Atlas (Cloud)**
- Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Create a new cluster
- Get your connection string
- Update the `MONGODB_URI` in `.env` file with your Atlas connection string

### 3. Environment Variables

The `.env` file is already created with default values:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/task6_auth_db
JWT_SECRET=cognifyz_task6_secret_key_2024_secure
JWT_EXPIRE=7d
```

**Important:** Change `JWT_SECRET` to a strong random string in production!

### 4. Start the Application

```bash
npm start
```

For development with auto-restart:
```bash
npm run dev
```

The server will start at: **http://localhost:3000**

## 📱 Usage

### 1. Register a New Account
- Navigate to http://localhost:3000
- Click "Get Started" or go to `/register`
- Fill in username, email, and password
- Submit the form

### 2. Login
- Go to `/login`
- Enter your email and password
- You'll be redirected to the dashboard

### 3. Dashboard
- Submit new form data with title and description
- View all your submitted forms
- Delete forms you no longer need
- Logout when done

## 🔒 API Endpoints

### Authentication (Public)

#### Register User
```
POST /api/auth/register
Content-Type: application/json

{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login User
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Form Data (Protected - Requires Authentication)

#### Create Form Data
```
POST /api/forms
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "My Form Title",
  "description": "Form description here"
}
```

#### Get All User's Forms
```
GET /api/forms
Authorization: Bearer <token>
```

#### Get Specific Form
```
GET /api/forms/:id
Authorization: Bearer <token>
```

#### Delete Form
```
DELETE /api/forms/:id
Authorization: Bearer <token>
```

## 🔐 Security Features

1. **Password Hashing**: All passwords are hashed using bcrypt before storage
2. **JWT Tokens**: Stateless authentication with 7-day expiration
3. **Authorization Middleware**: Protected routes verify token validity
4. **Input Validation**: Server-side validation using express-validator
5. **User Ownership**: Users can only access/modify their own data
6. **XSS Prevention**: HTML escaping on frontend

## 📁 Project Structure

```
Task 6/
├── models/
│   ├── User.js           # User schema with password hashing
│   └── FormData.js       # Form data schema
├── routes/
│   ├── auth.js           # Authentication routes
│   └── formData.js       # Form data CRUD routes
├── middleware/
│   └── auth.js           # JWT verification middleware
├── public/
│   ├── css/
│   │   └── style.css     # Modern styling
│   ├── js/
│   │   ├── auth.js       # Authentication logic
│   │   └── dashboard.js  # Dashboard functionality
│   ├── index.html        # Landing page
│   ├── register.html     # Registration page
│   ├── login.html        # Login page
│   └── dashboard.html    # User dashboard
├── .env                  # Environment variables
├── .env.example          # Environment template
├── server.js             # Express server setup
├── package.json          # Dependencies
└── README.md             # This file
```

## 🎨 UI Features

- **Dark Theme** with vibrant gradient accents
- **Glassmorphism** effects on cards
- **Smooth Animations** and transitions
- **Responsive Design** for mobile and desktop
- **Google Fonts** (Inter) for modern typography
- **Hover Effects** on interactive elements
- **Loading States** and error handling

## 🐛 Troubleshooting

### MongoDB Connection Error
- **Local MongoDB**: Make sure MongoDB service is running
  ```bash
  # Windows
  net start MongoDB
  
  # macOS/Linux
  sudo systemctl start mongod
  ```
- **MongoDB Atlas**: Check your connection string and network access settings

### Port Already in Use
- Change the `PORT` in `.env` file to a different port (e.g., 3001)

### Token Errors
- Clear browser localStorage and login again
- Check if JWT_SECRET is set in `.env`

## 📝 License

This project is part of the Cognifyz Internship program.

## 👨‍💻 Author

Created for Cognifyz Internship - Task 6

---

**Happy Coding! 🚀**
