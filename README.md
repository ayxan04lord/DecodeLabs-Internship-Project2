# Project 2: Backend API Development

A simple but well-structured REST API built with Node.js and Express for an article platform.

## Quick Start

### Installation

```bash
npm install
```

### Running the Server

```bash
npm start
```

The server will start on `http://localhost:3000`

You should see:

```
✓ Server running on http://localhost:3000
✓ Health check: http://localhost:3000/api/health
✓ Articles endpoint: http://localhost:3000/api/articles
```

## API Endpoints

### 1. Health Check

**Endpoint:** `GET /api/health`

**Description:** Server health check endpoint

**Response (200 OK):**

```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-02-15T10:30:45.123Z"
}
```

---

### 2. Get All Articles

**Endpoint:** `GET /api/articles`

**Description:** Retrieve all articles from the database

**Response (200 OK):**

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Getting Started with Node.js",
      "content": "Node.js is a JavaScript runtime built on Chrome's V8 JavaScript engine...",
      "author": "John Doe",
      "createdAt": "2024-01-15T00:00:00.000Z"
    },
    {
      "id": 2,
      "title": "Express.js Best Practices",
      "content": "Express is a minimal and flexible Node.js web application framework...",
      "author": "Jane Smith",
      "createdAt": "2024-01-20T00:00:00.000Z"
    }
  ],
  "message": "Articles retrieved successfully"
}
```

---

### 3. Get Single Article by ID

**Endpoint:** `GET /api/articles/:id`

**Description:** Retrieve a specific article by its ID

**Parameters:**

- `id` (required): Article ID (number)

**Example Request:**

```
GET /api/articles/1
```

**Response (200 OK):**

```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Getting Started with Node.js",
    "content": "Node.js is a JavaScript runtime built on Chrome's V8 JavaScript engine...",
    "author": "John Doe",
    "createdAt": "2024-01-15T00:00:00.000Z"
  },
  "message": "Article retrieved successfully"
}
```

**Response (404 Not Found):**

```json
{
  "success": false,
  "error": "Article not found",
  "details": ["No article found with ID: 999"]
}
```

**Response (400 Bad Request):**

```json
{
  "success": false,
  "error": "Invalid article ID",
  "details": ["Article ID must be a valid number"]
}
```

---

### 4. Create New Article

**Endpoint:** `POST /api/articles`

**Description:** Create a new article with validation

**Request Body:**

```json
{
  "title": "My New Article",
  "content": "This is the content of my article with at least 10 characters.",
  "author": "Jane Developer"
}
```

**Validation Rules:**

- `title`: Required, 3-100 characters
- `content`: Required, minimum 10 characters
- `author`: Required, non-empty string

**Response (201 Created):**

```json
{
  "success": true,
  "data": {
    "id": 4,
    "title": "My New Article",
    "content": "This is the content of my article with at least 10 characters.",
    "author": "Jane Developer",
    "createdAt": "2024-02-15T10:30:45.123Z"
  },
  "message": "Article created successfully"
}
```

**Response (400 Bad Request - Validation Failed):**

```json
{
  "success": false,
  "error": "Validation failed",
  "details": [
    "title must be at least 3 characters long",
    "content must be at least 10 characters long"
  ]
}
```

---

## HTTP Status Codes

| Code    | Meaning               | When Used                                 |
| ------- | --------------------- | ----------------------------------------- |
| **200** | OK                    | Successful GET request                    |
| **201** | Created               | Successful POST request (article created) |
| **400** | Bad Request           | Validation failed or invalid input        |
| **404** | Not Found             | Article ID doesn't exist                  |
| **500** | Internal Server Error | Server error                              |

---

## Project Structure

```
project2/
├── server.js              # Main entry point, Express app setup
├── routes/
│   └── articles.js        # All article endpoints (GET, POST)
├── middleware/
│   └── validate.js        # Input validation and sanitization
├── data/
│   └── articles.js        # In-memory data store
├── package.json           # Dependencies and scripts
└── README.md              # This file
```

---

## Key Features

✅ **RESTful API Design** - Uses proper HTTP methods and status codes
✅ **Input Validation** - Validates all user input before processing
✅ **Input Sanitization** - Trims whitespace and prevents injection attacks
✅ **CORS Enabled** - Frontend can connect from different origins
✅ **Error Handling** - Consistent error response format
✅ **In-Memory Storage** - No database setup required
✅ **Clean Code** - Well-commented and organized

---

## Testing the API

### Using cURL

```bash
# Health check
curl http://localhost:3000/api/health

# Get all articles
curl http://localhost:3000/api/articles

# Get single article
curl http://localhost:3000/api/articles/1

# Create new article
curl -X POST http://localhost:3000/api/articles \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My Article",
    "content": "This is my article content with more than 10 characters.",
    "author": "John Developer"
  }'
```

### Using Postman

1. Import the endpoints into Postman
2. Test each endpoint with the examples provided above
3. Try invalid inputs to see validation in action

---

## Security Considerations

- All inputs are validated before processing
- Whitespace is trimmed to prevent empty submissions
- Type checking ensures data integrity
- CORS is enabled but can be restricted to specific origins if needed
- Error messages don't expose sensitive system information

---

## Future Enhancements

- Add database integration (MongoDB, PostgreSQL)
- Add authentication and authorization
- Add pagination for large article lists
- Add search and filtering capabilities
- Add update (PUT/PATCH) and delete (DELETE) endpoints
- Add request logging and monitoring
- Add rate limiting

---

## Author

DecodeLabs Backend Intern - Project 2
