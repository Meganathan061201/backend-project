/**
 * Middleware to allow admin or the owner of the resource to access the route.
 * Used for GET and PUT /api/users/:id
 */
const ownerOrAdmin = (req, res, next) => {
  if (!req.user) {
    res.status(401);
    return next(new Error("Unauthorized"));
  }

  const isOwner = req.user._id.toString() === req.params.id;
  const isAdmin = req.user.role === "admin";

  if (isAdmin || isOwner) {
    return next();
  }

  res.status(403);
  return next(new Error("Forbidden"));
};

export default ownerOrAdmin;
