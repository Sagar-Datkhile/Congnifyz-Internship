# Task Manager App

A modern, full-stack Task Manager application with RESTful API, MongoDB database, and a stunning user interface.

## 🚀 Features

- **Full CRUD Operations**: Create, Read, Update, and Delete tasks
- **RESTful API**: Clean API design with proper HTTP methods
- **MongoDB Integration**: Persistent data storage with Mongoose ODM
- **Priority Levels**: Organize tasks by Low, Medium, or High priority
- **Status Tracking**: Mark tasks as Pending or Completed
- **Modern UI**: Dark theme with glassmorphism effects and smooth animations
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Real-time Updates**: Dynamic UI updates without page refresh

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally on port 27017)

## 🛠️ Installation

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment**:
   - The `.env` file is already configured for local MongoDB
   - Database: `taskmanager`
   - Port: `3000`

3. **Start MongoDB** (if not already running):
   ```bash
   mongod
   ```

4. **Start the Application**:
   ```bash
   # Development mode with auto-reload
   npm run dev

   # Production mode
   npm start
   ```

5. **Open in Browser**:
   ```
   http://localhost:3000
   ```

## 📡 API Endpoints

### Base URL: `/api/tasks`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Fetch all tasks |
| GET | `/:id` | Fetch single task by ID |
| POST | `/` | Create new task |
| PUT | `/:id` | Update task |
| DELETE | `/:id` | Delete task |

### Request/Response Examples

**Create Task (POST /api/tasks)**:
```json
{
  "title": "Complete project documentation",
  "description": "Write comprehensive README and API docs",
  "priority": "high"
}
```

**Response**:
```json
{
  "message": "Task created",
  "data": {
    "_id": "...",
    "title": "Complete project documentation",
    "description": "Write comprehensive README and API docs",
    "priority": "high",
    "status": "pending",
    "createdAt": "2025-11-22T14:59:03.000Z",
    "updatedAt": "2025-11-22T14:59:03.000Z"
  }
}
```

## 🗄️ Database Schema

```javascript
{
  title: String (required, max 100 chars),
  description: String (required, max 500 chars),
  priority: String (enum: ['low', 'medium', 'high'], default: 'medium'),
  status: String (enum: ['pending', 'completed'], default: 'pending'),
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-updated)
}
```

## 💻 Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Mongoose** - MongoDB ODM
- **dotenv** - Environment configuration
- **CORS** - Cross-origin resource sharing

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with custom properties
- **Vanilla JavaScript** - No frameworks, pure JS
- **Fetch API** - HTTP requests

### Database
- **MongoDB** - NoSQL database

## 🎨 Design Features

- **Dark Theme**: Easy on the eyes with vibrant accents
- **Glassmorphism**: Modern frosted glass effect on cards
- **Smooth Animations**: Micro-interactions for better UX
- **Priority Color Coding**: Visual distinction for task priorities
- **Responsive Grid**: Adapts to all screen sizes
- **Floating Shapes**: Animated background elements

## 📁 Project Structure

```
Task 5/
├── config/
│   └── database.js          # MongoDB connection
├── models/
│   └── Task.js              # Mongoose schema
├── routes/
│   └── taskRoutes.js        # API routes
├── public/
│   ├── css/
│   │   └── style.css        # Styles
│   ├── js/
│   │   └── app.js           # Frontend logic
│   └── index.html           # Main page
├── .env                     # Environment variables
├── .gitignore              # Git ignore rules
├── package.json            # Dependencies
├── server.js               # Express server
└── README.md               # Documentation
```

## 🔧 Development

- **Nodemon**: Auto-restarts server on file changes
- **ESLint**: Code quality (optional)
- **Prettier**: Code formatting (optional)

## 📝 Usage

1. **Create Tasks**: Fill out the form and click "Add Task"
2. **View Tasks**: All tasks display in a responsive grid
3. **Edit Tasks**: Click the edit icon to modify task details
4. **Toggle Status**: Click the checkmark to mark as complete/pending
5. **Delete Tasks**: Click the trash icon to remove tasks

## 🚦 Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Server Error

## 🤝 Contributing

Feel free to fork this project and submit pull requests!

## 📄 License

ISC

---

**Built with ❤️ for Cognifyz Internship - Task 5**
