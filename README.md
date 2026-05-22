# Project2 User API

A simple Node.js HTTP API for managing users. The project uses Node's built-in `http` module and stores user data in a local JSON file.

## Features

- Get all users
- Get a single user by ID
- Create a new user
- Update an existing user
- Delete a user
- JSON responses with success status, status code, message, and data
- Local file-based storage in `data/users.json`

## Requirements

- Node.js 18 or newer

## Installation

Install dependencies:

```bash
npm install
```

This project currently does not require external npm packages, but running `npm install` prepares the project if dependencies are added later.

## Running the Server

Start the API server:

```bash
npm start
```

The server runs at:

```text
http://localhost:3000
```

## API Endpoints

### Get All Users

```http
GET /users
```

Example:

```bash
curl http://localhost:3000/users
```

### Get User by ID

```http
GET /users/:id
```

Example:

```bash
curl http://localhost:3000/users/1
```

### Create User

```http
POST /users
```

Request body:

```json
{
  "name": "New User",
  "email": "newuser@example.com"
}
```

Example:

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"New User\",\"email\":\"newuser@example.com\"}"
```

### Update User

```http
PUT /users/:id
```

Request body:

```json
{
  "name": "Updated User",
  "email": "updated@example.com"
}
```

Example:

```bash
curl -X PUT http://localhost:3000/users/1 \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Updated User\",\"email\":\"updated@example.com\"}"
```

### Delete User

```http
DELETE /users/:id
```

Example:

```bash
curl -X DELETE http://localhost:3000/users/1
```

## Response Format

All responses follow this structure:

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Users fetched successfully",
  "data": []
}
```

## Validation and Errors

- `400` - Name and email are required when creating a user.
- `404` - User or route was not found.
- `405` - Method is not allowed for `/users`.
- `409` - Email already exists.
- `500` - Invalid JSON data.

## Project Structure

```text
project2/
+-- data/
|   +-- users.json
+-- utils/
|   +-- helpers.js
+-- package.json
+-- server.js
+-- README.md
```

## Notes

- User data is saved directly to `data/users.json`.
- The API does not use a database.
- Restarting the server does not reset user data because it is stored in the JSON file.
