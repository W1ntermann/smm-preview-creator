# API Documentation

## Base URL
```
Development: http://localhost:3001/api
Production: https://api.your-domain.com/api
```

## Authentication

All authenticated endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <access_token>
```

### POST /auth/register

Register a new user.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123",
  "name": "John Doe"
}
```

**Response (201):**
```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "USER",
    "createdAt": "2025-01-01T00:00:00.000Z"
  },
  "accessToken": "jwt_access_token",
  "refreshToken": "jwt_refresh_token"
}
```

### POST /auth/login

Login with email and password.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

**Response (200):**
```json
{
  "user": { /* user object */ },
  "accessToken": "jwt_access_token",
  "refreshToken": "jwt_refresh_token"
}
```

### POST /auth/refresh

Refresh access token using refresh token.

**Request:**
```json
{
  "refreshToken": "jwt_refresh_token"
}
```

**Response (200):**
```json
{
  "accessToken": "new_jwt_access_token",
  "refreshToken": "new_jwt_refresh_token"
}
```

## Users

### GET /users/me

Get current user profile. Requires authentication.

**Response (200):**
```json
{
  "id": "uuid",
  "email": "user@example.com",
  "name": "John Doe",
  "role": "USER",
  "createdAt": "2025-01-01T00:00:00.000Z",
  "updatedAt": "2025-01-01T00:00:00.000Z"
}
```

## Projects (To be implemented)

### GET /projects

Get all projects for the authenticated user.

**Query params:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)

**Response (200):**
```json
{
  "items": [
    {
      "id": "uuid",
      "title": "Summer Campaign",
      "description": "Social media campaign for summer",
      "createdAt": "2025-01-01T00:00:00.000Z",
      "updatedAt": "2025-01-01T00:00:00.000Z"
    }
  ],
  "total": 1,
  "page": 1,
  "pageSize": 10,
  "totalPages": 1
}
```

### POST /projects

Create a new project.

**Request:**
```json
{
  "title": "Summer Campaign",
  "description": "Social media campaign for summer"
}
```

**Response (201):**
```json
{
  "id": "uuid",
  "title": "Summer Campaign",
  "description": "Social media campaign for summer",
  "createdAt": "2025-01-01T00:00:00.000Z",
  "updatedAt": "2025-01-01T00:00:00.000Z"
}
```

## Templates (To be implemented)

### POST /templates

Create a new template.

**Request:**
```json
{
  "name": "Instagram Post Template",
  "projectId": "uuid (optional)",
  "data": {
    "width": 1080,
    "height": 1080,
    "aspectRatio": "1:1",
    "backgroundColor": "#ffffff",
    "layers": [
      {
        "id": "layer1",
        "type": "image",
        "order": 0,
        "x": 0,
        "y": 0,
        "width": 1080,
        "height": 1080,
        "data": {
          "url": "https://cloudinary.com/image.jpg"
        }
      },
      {
        "id": "layer2",
        "type": "text",
        "order": 1,
        "x": 100,
        "y": 100,
        "width": 880,
        "height": 200,
        "data": {
          "text": "Hello World",
          "fontSize": 48,
          "fontFamily": "Arial",
          "color": "#000000",
          "align": "center"
        }
      }
    ]
  }
}
```

## AI (To be implemented)

### POST /ai/generate-text

Generate text using OpenAI.

**Request:**
```json
{
  "prompt": "Create an Instagram caption for a coffee shop promotion",
  "tone": "casual",
  "length": "medium"
}
```

**Response (200):**
```json
{
  "variants": [
    "☕ New brew alert! Our seasonal coffee special is here...",
    "Coffee lovers rejoice! ☕ Check out our latest...",
    "Your daily dose of happiness starts here ☕..."
  ]
}
```

## Exports (To be implemented)

### POST /exports

Create a new export job.

**Request:**
```json
{
  "templateId": "uuid",
  "format": "PNG",
  "width": 1080,
  "height": 1080
}
```

**Response (201):**
```json
{
  "id": "uuid",
  "status": "PENDING",
  "templateId": "uuid",
  "format": "PNG",
  "width": 1080,
  "height": 1080,
  "createdAt": "2025-01-01T00:00:00.000Z"
}
```

### GET /exports/:id/status

Get export status and result.

**Response (200):**
```json
{
  "id": "uuid",
  "status": "READY",
  "resultUrl": "https://cloudinary.com/export.png",
  "format": "PNG",
  "width": 1080,
  "height": 1080,
  "createdAt": "2025-01-01T00:00:00.000Z",
  "updatedAt": "2025-01-01T00:00:00.000Z"
}
```

## Error Responses

All endpoints may return the following error formats:

**400 Bad Request:**
```json
{
  "statusCode": 400,
  "message": "Validation failed",
  "error": "Bad Request"
}
```

**401 Unauthorized:**
```json
{
  "statusCode": 401,
  "message": "Unauthorized",
  "error": "Unauthorized"
}
```

**404 Not Found:**
```json
{
  "statusCode": 404,
  "message": "Resource not found",
  "error": "Not Found"
}
```

**500 Internal Server Error:**
```json
{
  "statusCode": 500,
  "message": "Internal server error",
  "error": "Internal Server Error"
}
```
