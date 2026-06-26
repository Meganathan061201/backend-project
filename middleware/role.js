/**
 * Role-based access control middleware.
 * Admin can access all routes; other roles must match the allowed roles.
 *
 * Usage: authorize("admin")
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      res.status(401);
      return next(new Error("Unauthorized"));
    }

    // Admin has access to all routes
    if (req.user.role === "admin") {
      return next();
    }

    if (!roles.includes(req.user.role)) {
      res.status(403);
      return next(new Error("Forbidden"));
    }

    next();
  };
};

export default authorize;
