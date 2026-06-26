import jwt from "jsonwebtoken";

/**
 * Generate a JWT token with user id and role.
 * Token expires in 1 day.
 */
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });
};

export default generateToken;
