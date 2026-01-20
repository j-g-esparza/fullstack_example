# Todos Backend API

This directory contains the **Express.js backend** for the Todos application. It exposes a simple REST API for managing todos and is designed to live inside a **monorepo** alongside other services (e.g., frontend, shared packages).

---

## 🚀 Getting Started

### Prerequisites

* Node.js (v18+ recommended)
* npm / yarn / pnpm

### Install Dependencies

```bash
cd backend
npm install
```

### Run the Server

```bash
npm run dev
# or
npm start
```

By default, the API will run on:

```
http://localhost:3500
```

---

## 🏠 Home Route

### `GET /`

Health check / welcome route.

**Response**

```json
{
  "message": "Welcome to the API root!"
}
```

---

## 📌 API Overview

Base URL:

```
/api
```

All todo-related routes are grouped under `/todos` and handled using an Express `Router`.

---

## 📝 Todos API Documentation

### Get All Todos

**GET** `/api/todos`

Returns a list of all todos.

**Response – 200 OK**

```json
[
  {
    "id": "1",
    "title": "Learn Express",
    "completed": false
  }
]
```

---

### Get Todo by ID

**GET** `/api/todos/:id`

Fetch a single todo by its ID.

**Path Parameters**

| Name | Type   | Description |
| ---- | ------ | ----------- |
| id   | string | Todo ID     |

**Responses**

* **200 OK** – Todo found
* **404 Not Found** – Todo does not exist

```json
{
  "id": "1",
  "title": "Learn Express",
  "completed": false
}
```

---

### Create a New Todo

**POST** `/api/todos`

Creates a new todo item.

**Request Body**

```json
{
  "title": "Build a Todos API",
  "completed": false
}
```

**Response – 201 Created**

```json
{
  "title": "Build a Todos API",
  "completed": false
}
```

---

### Update an Existing Todo

**PUT** `/api/todos/:id`

Updates an existing todo by ID.

**Request Body**

```json
{
  "title": "Build a REST API",
  "completed": true
}
```

**Responses**

* **200 OK** – Todo updated
* **404 Not Found** – Todo does not exist

```json
{
  "title": "Build a REST API",
  "completed": true
}
```

---

### Delete a Todo

**DELETE** `/api/todos/:id`

Deletes a todo by ID.

**Responses**

* **200 OK** – Todo deleted
* **404 Not Found** – Todo does not exist

```json
{
  "message": "Todo deleted successfully"
}
```

---

### Clears Todo List

**DELETE** `/api/todos/clear`

Deletes all items from Todo list.

**Responses**

* **200 OK** – Todos cleared

```json
{
  "message": "All todos cleared successfully"
}
```

---

## 🧠 Architecture Notes

* Routes are defined using **Express Router**
* Business logic is handled in a `TodoController`
* Routes instantiate the controller per request
* Error handling returns appropriate HTTP status codes

---

## 🛠 Tech Stack

* Node.js
* Express.js
* ES Modules (`import/export`)

---

## 🔒 Error Handling

* `404` for missing resources
* `500` for unexpected server errors
* JSON responses for API consistency

---

## 📌 Future Improvements

* Input validation (Zod / Joi)
* Persistent storage (PostgreSQL, MongoDB)
* Authentication & authorization
* Centralized error middleware
* OpenAPI / Swagger docs

---

