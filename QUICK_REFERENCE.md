# Quick Reference Guide

## Start the Server

```bash
npm install    # First time only
npm start      # Start the server
```

Server runs on: `http://localhost:3000`

---

## API Endpoints

### 1. Health Check

```
GET /api/health
```

Returns: `{ success: true, message: "Server is running", timestamp: "..." }`

### 2. Get All Articles

```
GET /api/articles
```

Returns: `{ success: true, data: [...], message: "..." }`

### 3. Get Single Article

```
GET /api/articles/1
```

Returns: `{ success: true, data: {...}, message: "..." }`

### 4. Create Article

```
POST /api/articles
Content-Type: application/json

{
  "title": "Article Title",
  "content": "Article content (min 10 chars)",
  "author": "Author Name"
}
```

Returns: `{ success: true, data: {...}, message: "..." }`

---

## Validation Rules

| Field   | Rules                           |
| ------- | ------------------------------- |
| title   | Required, 3-100 characters      |
| content | Required, minimum 10 characters |
| author  | Required, non-empty string      |

---

## HTTP Status Codes

| Code | Meaning                        |
| ---- | ------------------------------ |
| 200  | Success (GET)                  |
| 201  | Created (POST)                 |
| 400  | Bad Request (validation error) |
| 404  | Not Found                      |
| 500  | Server Error                   |

---

## Test with cURL

```bash
# Health check
curl http://localhost:3000/api/health

# Get all articles
curl http://localhost:3000/api/articles

# Get article by ID
curl http://localhost:3000/api/articles/1

# Create article
curl -X POST http://localhost:3000/api/articles \
  -H "Content-Type: application/json" \
  -d '{"title":"Test","content":"Test content here","author":"Me"}'
```

---

## Project Files

- `server.js` - Main Express app
- `routes/articles.js` - Article endpoints
- `middleware/validate.js` - Input validation
- `data/articles.js` - In-memory data store
- `package.json` - Dependencies
- `README.md` - Full documentation
- `TEST_EXAMPLES.md` - Testing guide

---

## Response Format

### Success

```json
{
  "success": true,
  "data": { ... },
  "message": "Description"
}
```

### Error

```json
{
  "success": false,
  "error": "Error type",
  "details": ["Error message 1", "Error message 2"]
}
```

---

## Common Issues

**Port already in use?**

```bash
# Use different port
PORT=3001 npm start
```

**Module not found?**

```bash
# Reinstall dependencies
npm install
```

**CORS error?**

- CORS is enabled by default
- Can be restricted in server.js if needed

---

## Next Steps

1. ✅ API is working
2. ✅ All endpoints tested
3. ✅ Validation working
4. ✅ Error handling working

Ready to:

- Connect frontend to this API
- Add database integration
- Add authentication
- Deploy to production
