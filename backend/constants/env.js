export const APP_ENV = process.env.APP_ENV || process.env.NODE_ENV || "development";
export const IS_PRODUCTION = APP_ENV === "production";
export const COOKIE_NAME = "pinboard_token";
