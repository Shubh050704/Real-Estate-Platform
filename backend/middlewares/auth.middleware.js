import jwt from "jsonwebtoken";
import User from "../models/usermodel.js";

// Protect Middleware
export const protect = async (req, res, next) => {
  try {
    let token;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not authorized, token missing",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = await User.findById(decoded.id).select("-password");

    // ✅ ADDED: Check if user actually exists in the database.
    // This prevents an error if the user has been deleted.
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }

    // Existing block check
    if (req.user.isBlocked) {
      return res.status(403).json({
        success: false,
        message: "Your account has been blocked by an admin.",
      });
    }

    next();
  } catch (err) {
  
    // "Account has been blocked" because many other errors
    // (invalid token, expired token, wrong JWT secret, etc.)
    // can also reach here.
    return res.status(401).json({
      success: false,
      message: "Not authorized, invalid token",
    });
  }
}; 

// to be defined INSIDE protect().

// Role-Based Authorization Middleware
export const authorize = (...roles) => {
  return (req, res, next) => {
    // Checks whether the logged-in user's role
    // is included in the allowed roles.
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "Access denied. You don't have permission",
      });
    }

    next();
  };
};



