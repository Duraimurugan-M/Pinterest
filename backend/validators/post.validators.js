import { body, param, query } from "express-validator";

export const idParamValidator = [param("id").isMongoId()];

export const createPostValidator = [
  body("title").trim().isLength({ min: 2, max: 100 }),
  body("description").optional({ values: "falsy" }).trim().isLength({ max: 1000 }),
  body("category").trim().isLength({ min: 2, max: 40 }),
  body("tags").optional({ values: "falsy" }),
];

export const updatePostValidator = [
  ...idParamValidator,
  body("title").optional().trim().isLength({ min: 2, max: 100 }),
  body("description").optional({ values: "falsy" }).trim().isLength({ max: 1000 }),
  body("category").optional().trim().isLength({ min: 2, max: 40 }),
  body("tags").optional({ values: "falsy" }),
];

export const commentValidator = [
  ...idParamValidator,
  body("text").trim().isLength({ min: 1, max: 500 }),
];

export const listPostsValidator = [
  query("page").optional().isInt({ min: 1 }),
  query("limit").optional().isInt({ min: 1, max: 40 }),
  query("createdBy").optional().isMongoId(),
  query("savedBy").optional().isMongoId(),
  query("exclude").optional().isMongoId(),
];
