// Error handling middleware
// Must be placed AFTER all other routes and middleware

const errorHandler = (err, req, res, next) => {
    // Log the error details for debugging
    console.error("ERROR:", {
        message: err.message,
        stack: err.stack,
        status: err.status || 500
    });

    // Handle mongoose validation errors
    if (err.name === "ValidationError") {
        const messages = Object.values(err.errors).map(e => e.message);
        return res.status(400).json({
            success: false,
            message: "Validation Error",
            errors: messages
        });
    }

    // Handle mongoose duplicate key error
    if (err.code === 11000) {
        const field = Object.keys(err.keyPattern)[0];
        return res.status(400).json({
            success: false,
            message: `${field} already exists`
        });
    }

    // Handle JWT errors
    if (err.name === "JsonWebTokenError") {
        return res.status(401).json({
            success: false,
            message: "Invalid token"
        });
    }

    if (err.name === "TokenExpiredError") {
        return res.status(401).json({
            success: false,
            message: "Token expired"
        });
    }

    // Handle custom errors (passed from routes)
    if (err.status) {
        return res.status(err.status).json({
            success: false,
            message: err.message
        });
    }

    // Generic server error (fallback)
    res.status(500).json({
        success: false,
        message: "Server error",
        error: process.env.NODE_ENV === "development" ? err.message : undefined
    });
};

module.exports = errorHandler;
