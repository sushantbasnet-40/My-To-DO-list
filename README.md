# To-Do List REST API

## Introduction

This project is a To-Do List REST API developed using Node.js, Express.js, and MongoDB. It allows users to create, retrieve, update, and delete tasks. The API uses Mongoose to manage MongoDB data and Postman to test its endpoints.

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman
- JavaScript

## Features

- Create a new task.
- Retrieve all tasks.
- Retrieve a single task by ID.
- Update existing tasks.
- Delete tasks.
- Filter tasks by completion status.
- Validate task information.
- Handle errors and invalid requests.

## Project Structure

```text
todo-list-api/
├── config/
│   └── db.js
├── middleware/
│   └── errorHandler.js
├── models/
│   └── Task.js
├── routes/
│   └── taskRoutes.js
├── .env
├── .gitignore
├── package.json
├── server.js
├── README.md
└── To-Do-List-API.postman_collection.json
```

## Installation and Setup

1. Clone or download this repository.
2. Open the project folder in the terminal.
3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file and add your MongoDB connection string:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

5. Start the development server:

```bash
npm run dev
```

The API will run at:

`http://localhost:5000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get a single task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

To filter tasks by completion status, use:

- `/api/tasks?completed=true`
- `/api/tasks?completed=false`

## Testing

All five API endpoints were tested using Postman. Successful responses and error handling were checked to verify that the API works correctly.

The exported Postman collection is included in this repository for testing the endpoints.

## Author

Sushant Basnet