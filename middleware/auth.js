require("dotenv").config();
const jwt = require("jsonwebtoken"); // Make sure this is imported

// Middleware for authentication
exports.auth = (req, res, next) => {
    try {
        // Extract JWT Token from body, header, or cookies
        const token = 
            req.body.token || 
            req.header("Authorization")?.replace("Bearer ", "") || 
            req.cookies?.token;

        // If token is missing
        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Token missing",
            });
        }

        try {
            // Verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = decoded; // Attach decoded user info to request
        } catch (err) {
            return res.status(401).json({
                success: false,
                message: "Token is invalid",
            });
        }

        next(); // Proceed to next middleware or route
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "Something went wrong while verifying token",
        });
    }
};

// Middleware for Student Authorization
exports.isStudent = (req, res, next) => {
    try {
        if (req.user.role !== "Student") {
            return res.status(403).json({
                success: false,
                message: "Access denied: Students only",
            });
        }
        next();
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "User role check failed",
        });
    }
};

// Middleware for Admin Authorization
exports.isAdmin = (req, res, next) => {
    try {
        if (req.user.role !== "Admin") {
            return res.status(403).json({
                success: false,
                message: "Access denied: Admins only",
            });
        }
        next();
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "User role check failed",
        });
    }
};
