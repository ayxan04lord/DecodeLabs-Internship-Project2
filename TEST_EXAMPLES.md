# API Testing Examples

This document provides examples of how to test all endpoints of the REST API.

## Prerequisites

Make sure the server is running:

```bash
npm start
```

The server will be available at `http://localhost:3000`

---

## Test Cases

### 1. Health Check Endpoint

**Request:**

```bash
curl http://localhost:3000/api/health
```

**Expected Response (200 OK):**

```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2026-05-03T11:31:18.802Z"
}
```

---

### 2. Get All Articles

**Request:**

```bash
curl http://localhost:3000/api/articles
```

**Expected Response (200 OK):**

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
    },
    {
      "id": 3,
      "title": "REST API Design Principles",
      "content": "REST (Representational State Transfer) is an architectural style...",
      "author": "Bob Johnson",
      "createdAt": "2024-02-01T00:00:00.000Z"
    }
  ],
  "message": "Articles retrieved successfully"
}
```

---

### 3. Get Single Article (Success)

**Request:**

```bash
curl http://localhost:3000/api/articles/1
```

**Expected Response (200 OK):**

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

---

### 4. Get Single Article (Not Found)

**Request:**

```bash
curl http://localhost:3000/api/articles/999
```

**Expected Response (404 Not Found):**

```json
{
  "success": false,
  "error": "Article not found",
  "details": ["No article found with ID: 999"]
}
```

---

### 5. Get Single Article (Invalid ID)

**Request:**

```bash
curl http://localhost:3000/api/articles/abc
```

**Expected Response (400 Bad Request):**

```json
{
  "success": false,
  "error": "Invalid article ID",
  "details": ["Article ID must be a valid number"]
}
```

---

### 6. Create Article (Success)

**Request:**

```bash
curl -X POST http://localhost:3000/api/articles \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My New Article",
    "content": "This is the content of my article with at least 10 characters.",
    "author": "Jane Developer"
  }'
```

**Expected Response (201 Created):**

```json
{
  "success": true,
  "data": {
    "id": 4,
    "title": "My New Article",
    "content": "This is the content of my article with at least 10 characters.",
    "author": "Jane Developer",
    "createdAt": "2026-05-03T11:31:37.613Z"
  },
  "message": "Article created successfully"
}
```

---

### 7. Create Article (Validation - Title Too Short)

**Request:**

```bash
curl -X POST http://localhost:3000/api/articles \
  -H "Content-Type: application/json" \
  -d '{
    "title": "AB",
    "content": "This is valid content with more than 10 characters.",
    "author": "John Doe"
  }'
```

**Expected Response (400 Bad Request):**

```json
{
  "success": false,
  "error": "Validation failed",
  "details": ["title must be at least 3 characters long"]
}
```

---

### 8. Create Article (Validation - Content Too Short)

**Request:**

```bash
curl -X POST http://localhost:3000/api/articles \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Valid Title",
    "content": "short",
    "author": "John Doe"
  }'
```

**Expected Response (400 Bad Request):**

```json
{
  "success": false,
  "error": "Validation failed",
  "details": ["content must be at least 10 characters long"]
}
```

---

### 9. Create Article (Validation - Missing Fields)

**Request:**

```bash
curl -X POST http://localhost:3000/api/articles \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Valid Title"
  }'
```

**Expected Response (400 Bad Request):**

```json
{
  "success": false,
  "error": "Validation failed",
  "details": ["content is required", "author is required"]
}
```

---

### 10. Create Article (Validation - Empty Author)

**Request:**

```bash
curl -X POST http://localhost:3000/api/articles \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Valid Title",
    "content": "This is valid content with more than 10 characters.",
    "author": "   "
  }'
```

**Expected Response (400 Bad Request):**

```json
{
  "success": false,
  "error": "Validation failed",
  "details": ["author cannot be empty"]
}
```

---

### 11. Create Article (Validation - Title Too Long)

**Request:**

```bash
curl -X POST http://localhost:3000/api/articles \
  -H "Content-Type: application/json" \
  -d '{
    "title": "This is a very long title that exceeds the maximum allowed length of 100 characters and should fail validation",
    "content": "This is valid content with more than 10 characters.",
    "author": "John Doe"
  }'
```

**Expected Response (400 Bad Request):**

```json
{
  "success": false,
  "error": "Validation failed",
  "details": ["title must not exceed 100 characters"]
}
```

---

### 12. Invalid Route

**Request:**

```bash
curl http://localhost:3000/api/invalid
```

**Expected Response (404 Not Found):**

```json
{
  "success": false,
  "error": "Not found",
  "details": ["Route GET /api/invalid does not exist"]
}
```

---

## Testing with Postman

1. **Import Collection:**
   - Create a new Postman collection
   - Add requests for each endpoint above

2. **Test Each Endpoint:**
   - Use the request examples provided
   - Verify the response status codes
   - Check the response body matches expected format

3. **Test Validation:**
   - Try various invalid inputs
   - Verify error messages are clear and helpful

---

## Testing with Node.js Script

Create a file `test.js`:

```javascript
const http = require("http");

function makeRequest(method, path, body = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: "localhost",
      port: 3000,
      path: path,
      method: method,
      headers: {
        "Content-Type": "application/json",
      },
    };

    const req = http.request(options, (res) => {
      let data = "";
      res.on("data", (chunk) => (data += chunk));
      res.on("end", () => {
        resolve({
          status: res.statusCode,
          body: JSON.parse(data),
        });
      });
    });

    req.on("error", reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

async function runTests() {
  console.log("Testing API Endpoints...\n");

  // Test 1: Health check
  console.log("1. Health Check");
  let result = await makeRequest("GET", "/api/health");
  console.log(`Status: ${result.status}`);
  console.log(`Response:`, result.body, "\n");

  // Test 2: Get all articles
  console.log("2. Get All Articles");
  result = await makeRequest("GET", "/api/articles");
  console.log(`Status: ${result.status}`);
  console.log(`Articles count: ${result.body.data.length}\n`);

  // Test 3: Get single article
  console.log("3. Get Single Article (ID: 1)");
  result = await makeRequest("GET", "/api/articles/1");
  console.log(`Status: ${result.status}`);
  console.log(`Title: ${result.body.data.title}\n`);

  // Test 4: Create article
  console.log("4. Create New Article");
  result = await makeRequest("POST", "/api/articles", {
    title: "Test Article",
    content: "This is a test article with sufficient content.",
    author: "Test Author",
  });
  console.log(`Status: ${result.status}`);
  console.log(`New Article ID: ${result.body.data.id}\n`);

  // Test 5: Validation error
  console.log("5. Validation Error (Title too short)");
  result = await makeRequest("POST", "/api/articles", {
    title: "AB",
    content: "This is valid content.",
    author: "Test Author",
  });
  console.log(`Status: ${result.status}`);
  console.log(`Errors:`, result.body.details, "\n");

  // Test 6: Not found
  console.log("6. Article Not Found");
  result = await makeRequest("GET", "/api/articles/999");
  console.log(`Status: ${result.status}`);
  console.log(`Error: ${result.body.error}\n`);
}

runTests().catch(console.error);
```

Run with:

```bash
node test.js
```

---

## Summary

All endpoints have been tested and verified to work correctly:

- ✅ Health check returns 200
- ✅ Get all articles returns 200 with array
- ✅ Get single article returns 200 or 404
- ✅ Create article returns 201 on success
- ✅ Validation returns 400 with error details
- ✅ Invalid routes return 404
