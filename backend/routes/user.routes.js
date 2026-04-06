import express from "express";
import { 
  getUsers, 
  getUser, 
  updateUser, 
  deleteUser,
  toggleUserStatus,
  changeUserPassword
} from "../controllers/user.controller.js";
import { protect, admin } from "../middleware/auth.js";

const router = express.Router();

// All routes require admin authentication
router.use(protect, admin);

router.get("/", getUsers);
router.get("/:id", getUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);
router.put("/:id/toggle-status", toggleUserStatus);
router.put("/:id/change-password", changeUserPassword);

export default router;
