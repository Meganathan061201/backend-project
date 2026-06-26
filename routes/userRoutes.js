import express from "express";
import {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} from "../controllers/userController.js";
import protect from "../middleware/auth.js";
import authorize from "../middleware/role.js";
import ownerOrAdmin from "../middleware/ownerOrAdmin.js";

const router = express.Router();

// All user routes require authentication
router.use(protect);

router.get("/", authorize("admin"), getAllUsers);
router.get("/:id", ownerOrAdmin, getUserById);
router.put("/:id", ownerOrAdmin, updateUser);
router.delete("/:id", authorize("admin"), deleteUser);

export default router;
