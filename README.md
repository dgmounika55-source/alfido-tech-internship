# Task 1 - RESTful API using Node.js, Express.js and MongoDB

## Objective

Develop a RESTful API that performs CRUD (Create, Read, Update, Delete) operations using Node.js, Express.js, and MongoDB.

## Technologies Used

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* Postman
* dotenv

## Project Structure

Task-1-REST-API

├── models

│ └── User.js

├── routes

│ └── userRoutes.js

├── .env

├── package.json

├── server.js

└── README.md

## Features

* Create a new user
* Get all users
* Get a single user by ID
* Update user details
* Delete a user
* MongoDB integration using Mongoose
* Error handling

## API Endpoints

### Create User

POST /api/users

### Get All Users

GET /api/users

### Get Single User

GET /api/users/:id

### Update User

PUT /api/users/:id

### Delete User

DELETE /api/users/:id

## Installation

1. Clone the repository
2. Install dependencies

npm install

3. Create a .env file

MONGO_URI=your_mongodb_connection_string
PORT=5000

4. Start the server

node server.js

## Sample Request

POST /api/users

{
"name": "Alex",
"email": "[alex@example.com](mailto:alex@example.com)",
"age": 26
}

## Sample Response

{
"_id": "sample_id",
"name": "Alex",
"email": "[alex@example.com](mailto:alex@example.com)",
"age": 26,
"__v": 0
}

## Output

The API successfully performs Create, Read, Update, and Delete operations on MongoDB data using REST endpoints.

## Author

Internship Task Submission
