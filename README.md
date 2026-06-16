# Task Management API

A RESTful Task Management API built using FastAPI and MongoDB. This project allows users to create, retrieve, update, and delete tasks while demonstrating core backend development concepts such as API design, request validation, database integration, and CRUD operations.

## Features

* Create new tasks
* Retrieve all tasks
* Retrieve a specific task by ID
* Update existing tasks
* Delete tasks
* MongoDB integration using PyMongo
* Request and response validation using Pydantic
* Proper HTTP status codes and error handling

## Tech Stack

* FastAPI
* MongoDB
* PyMongo
* Pydantic
* Uvicorn

## Project Structure

task_management_api/

├── database.py

├── main.py

├── schemas.py

├── requirements.txt

├── README.md

└── .gitignore

## Installation

### Clone the repository

git clone https://github.com/mismatch9827-wq/Task-Management-API

cd task_management_api

### Create a virtual environment

python -m venv .venv

### Activate virtual environment

Windows:

.venv\Scripts\activate

### Install dependencies

pip install -r requirements.txt

### Start MongoDB

Make sure MongoDB is running locally on:

mongodb://localhost:27017/

### Run the application

uvicorn main:app --reload

## API Endpoints

### Create Task

POST /tasks

### Get All Tasks

GET /tasks

### Get Task By ID

GET /tasks/{task_id}

### Update Task

PUT /tasks/{task_id}

### Delete Task

DELETE /tasks/{task_id}

## Example Task

{
"title": "Learn FastAPI",
"description": "Build a CRUD API",
"priority": "High",
"deadline": "2026-06-20",
"completed": false
}

## Learning Outcomes

This project helped me understand:

* REST API development with FastAPI
* CRUD operations
* MongoDB integration
* Pydantic data validation
* ObjectId handling in MongoDB
* HTTP status codes and exception handling
* API testing using Swagger UI

## Future Improvements

* Task completion endpoint
* Filtering and sorting
* Authentication and authorization
* Pagination
* Docker support
* Frontend integration with React
