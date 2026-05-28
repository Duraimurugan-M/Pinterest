import { Router } from "express";
import { getMyLibrary, updateMe } from "../controllers/user.controller.js";
import { protect } from "../middleware/auth.js";
import { validateRequest } from "../middleware/errorHandler.js";
import { updateMeValidator } from "../validators/user.validators.js";

const router = Router();

router.use(protect);
router.patch("/me", updateMeValidator, validateRequest, updateMe);
router.get("/me/library", getMyLibrary);

export default router;
