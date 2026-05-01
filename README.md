# Backend Blog API

A complete Node.js and Express backend API using MVC structure and an in-memory array as a fake database.

## Folder Structure

```text
ASSIGNMENT 03/
├── controllers/
│   └── topicController.js
├── middleware/
│   └── logger.js
├── models/
│   └── topicsModel.js
├── routes/
│   └── topicRoutes.js
├── package.json
├── README.md
└── server.js
```

## Installation Steps

```bash
npm install
node server.js
```

The server runs on:

```text
http://localhost:5000
```

## API Endpoints

```text
GET /api/topics
GET /api/topics/:id
GET /api/topics/search/:name
```

## Postman Examples

```text
GET http://localhost:5000/api/topics
GET http://localhost:5000/api/topics/1
GET http://localhost:5000/api/topics/search/jwt
```
