import { Router } from "express";
import { login, logout, me, register } from "../controllers/auth.controller.js";
import { validateRequest } from "../middleware/errorHandler.js";
import { loginValidator, registerValidator } from "../validators/auth.validators.js";

const router = Router();

router.post("/register", registerValidator, validateRequest, register);
router.post("/login", loginValidator, validateRequest, login);
router.post("/logout", logout);
router.get("/me", me);

export default router;
