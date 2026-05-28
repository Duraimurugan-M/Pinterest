import { body } from "express-validator";

export const updateMeValidator = [
  body("username").optional().trim().isLength({ min: 3, max: 30 }),
  body("bio").optional({ values: "falsy" }).trim().isLength({ max: 240 }),
  body("avatar").optional({ values: "falsy" }).isURL(),
];
