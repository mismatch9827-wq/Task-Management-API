# Task Management API

A full-stack Task Management application with a FastAPI backend and React frontend. Create, retrieve, update, and delete tasks with a modern, responsive UI. Features MongoDB integration, real-time updates, and Tailwind CSS styling.

## Features

* ✅ Create, read, update, and delete tasks
* ✅ Mark tasks as complete/pending
* ✅ Set priority levels and deadlines
* ✅ Add descriptions to tasks
* ✅ Real-time UI updates
* ✅ Responsive design with Tailwind CSS
* ✅ MongoDB integration with PyMongo
* ✅ FastAPI with CORS support
* ✅ Request validation with Pydantic

## Tech Stack

### Backend
* FastAPI
* MongoDB
* PyMongo
* Pydantic
* Uvicorn

### Frontend
* React 19
* Vite
* Tailwind CSS
* React Hooks

## Project Structure

```
task-management-api/
├── backend files (main.py, database.py, schemas.py, requirements.txt)
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
└── README.md
```

## Installation & Setup

### Prerequisites
* Python 3.8+
* Node.js 18+
* MongoDB running locally on `mongodb://localhost:27017/`

### Backend Setup

1. Create and activate a virtual environment:
```bash
python -m venv .venv
.venv\Scripts\activate  # Windows
source .venv/bin/activate  # macOS/Linux
```

2. Install Python dependencies:
```bash
pip install -r requirements.txt
```

3. Start the backend server:
```bash
uvicorn main:app --reload
```
Backend runs on: **http://localhost:8000**

### Frontend Setup

1. Navigate to the frontend folder:
```bash
cd frontend
```

2. Install Node dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```
Frontend runs on: **http://localhost:5174**

### Start MongoDB

Ensure MongoDB is running locally:
```bash
mongod
```
Or if using MongoDB Atlas, update the connection string in `database.py`

## API Endpoints

All endpoints are prefixed with `http://localhost:8000`

### Tasks
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/tasks/` | Create a new task |
| GET | `/tasks/` | Get all tasks |
| GET | `/tasks/{task_id}` | Get a specific task |
| PUT | `/tasks/{task_id}` | Update a task |
| DELETE | `/tasks/{task_id}` | Delete a task |

### Example Task Payload

```json
{
  "title": "Learn FastAPI",
  "description": "Build a CRUD API with MongoDB",
  "priority": "High",
  "deadline": "2026-06-30",
  "completed": false
}
```

### Example Response

```json
{
  "id": "507f1f77bcf86cd799439011",
  "title": "Learn FastAPI",
  "description": "Build a CRUD API with MongoDB",
  "priority": "High",
  "deadline": "2026-06-30",
  "completed": false
}
```

## Running the Complete Application

### Terminal 1 - Start Backend
```bash
uvicorn main:app --reload
```

### Terminal 2 - Start Frontend
```bash
cd frontend
npm run dev
```

Open your browser to **http://localhost:5174/** to use the application.

## Usage

1. Enter a task title (required) and optional description, priority, and deadline
2. Click "Publish Task" to create the task
3. View all tasks in the Task Board on the right
4. Click "Pending/Completed" to toggle task status
5. Click "Edit" to modify a task
6. Click "Delete" to remove a task

## API Documentation

Once the backend is running, view interactive API docs at:
- Swagger UI: **http://localhost:8000/docs**
- ReDoc: **http://localhost:8000/redoc**

## Learning Outcomes

This full-stack project demonstrates:

* REST API development with FastAPI
* CRUD operations and database design
* MongoDB integration with PyMongo
* Pydantic data validation and serialization
* ObjectId handling in MongoDB
* HTTP status codes and error handling
* React hooks (useState, useEffect)
* Fetch API for client-server communication
* Tailwind CSS for responsive styling
* Vite for modern frontend tooling
* CORS configuration for cross-origin requests

## Future Improvements

* User authentication and authorization
* Task categories/tags
* Filtering and sorting options
* Pagination for large task lists
* Task attachments
* Email notifications
* Docker containerization
* Unit and integration tests
* Deployment to cloud platform
