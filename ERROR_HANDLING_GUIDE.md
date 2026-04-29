# REST API Error Handling Guide

## How It Works

### 1. **Error Handler Middleware** (`middleware/errorHandler.js`)

- Placed **LAST** in server.js (after all routes)
- Catches all errors thrown or passed via `next(err)`
- Formats responses consistently
- Handles specific error types (validation, JWT, duplicate key, etc.)

### 2. **Pattern for Routes**

Instead of sending errors directly, **throw errors** and let the middleware handle it:

```javascript
// ❌ OLD WAY (DON'T USE)
router.post("/login", async (req, res) => {
  if (!email) {
    return res.status(400).json({ message: "Email required" });
  }
});

// ✅ NEW WAY (RECOMMENDED)
router.post("/login", async (req, res, next) => {
  try {
    if (!email) {
      const error = new Error("Email required");
      error.status = 400;
      throw error;
    }
    // ... rest of code
  } catch (err) {
    next(err); // Pass to error handler middleware
  }
});
```

### 3. **Server Setup** (server.js)

```javascript
// ... other middleware and routes ...

// Use all routes first
app.use("/api/auth", authRoutes);
app.use("/api/transactions", transactionRoutes);

// Error handler MUST be LAST
app.use(errorHandler);
```

## Response Format

All errors return in this format:

```json
{
  "success": false,
  "message": "Error description",
  "errors": [] // For validation errors
}
```

## Common Error Types Handled

| Error Type                   | HTTP Status | Example                            |
| ---------------------------- | ----------- | ---------------------------------- |
| Validation Error             | 400         | Missing required fields            |
| Duplicate Key (email exists) | 400         | User with email already registered |
| Invalid Token                | 401         | Expired or malformed JWT           |
| Token Expired                | 401         | JWT token expired                  |
| Server Error                 | 500         | Database connection failed         |

## Quick Checklist

✅ Route parameter `next` added to handler  
✅ `try/catch` wraps async code  
✅ Errors thrown with `error.status` property  
✅ `next(err)` called in catch block  
✅ Error middleware added LAST in server.js

---

**Key Benefit**: Centralized error handling means consistent error responses across your entire API!

# REST API Error Handling Guide

## How It Works

### 1. **Error Handler Middleware** (`middleware/errorHandler.js`)

- Placed **LAST** in server.js (after all routes)
- Catches all errors thrown or passed via `next(err)`
- Formats responses consistently
- Handles specific error types (validation, JWT, duplicate key, etc.)

### 2. **Pattern for Routes**

Instead of sending errors directly, **throw errors** and let the middleware handle it:

```javascript
// ❌ OLD WAY (DON'T USE)
router.post("/login", async (req, res) => {
  if (!email) {
    return res.status(400).json({ message: "Email required" });
  }
});

// ✅ NEW WAY (RECOMMENDED)
router.post("/login", async (req, res, next) => {
  try {
    if (!email) {
      const error = new Error("Email required");
      error.status = 400;
      throw error;
    }
    // ... rest of code
  } catch (err) {
    next(err); // Pass to error handler middleware
  }
});
```

### 3. **Server Setup** (server.js)

```javascript
// ... other middleware and routes ...

// Use all routes first
app.use("/api/auth", authRoutes);
app.use("/api/transactions", transactionRoutes);

// Error handler MUST be LAST
app.use(errorHandler);
```

## Response Format

All errors return in this format:

```json
{
  "success": false,
  "message": "Error description",
  "errors": [] // For validation errors
}
```

## Common Error Types Handled

| Error Type                   | HTTP Status | Example                            |
| ---------------------------- | ----------- | ---------------------------------- |
| Validation Error             | 400         | Missing required fields            |
| Duplicate Key (email exists) | 400         | User with email already registered |
| Invalid Token                | 401         | Expired or malformed JWT           |
| Token Expired                | 401         | JWT token expired                  |
| Server Error                 | 500         | Database connection failed         |

## Quick Checklist

✅ Route parameter `next` added to handler  
✅ `try/catch` wraps async code  
✅ Errors thrown with `error.status` property  
✅ `next(err)` called in catch block  
✅ Error middleware added LAST in server.js

---

**Key Benefit**: Centralized error handling means consistent error responses across your entire API!
