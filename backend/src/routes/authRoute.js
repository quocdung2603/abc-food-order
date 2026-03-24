import express from "express";
import {
  signIn,
  signUp,
  signOut,
  refreshToken,
} from "../controllers/authController.js";

const router = express.Router();

router.post("/signin", signIn);
router.post("/signup", signUp);
router.post("/signout", signOut);
router.post("/refresh", refreshToken);

export default router;
