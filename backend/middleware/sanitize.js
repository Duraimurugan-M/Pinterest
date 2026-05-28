import xss from "xss";

const cleanValue = (value) => {
  if (typeof value === "string") return xss(value.trim());
  if (Array.isArray(value)) return value.map(cleanValue);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value)
        .filter(([key]) => !key.startsWith("$") && !key.includes("."))
        .map(([key, item]) => [key, cleanValue(item)])
    );
  }
  return value;
};

export const mongoSanitizeRequest = (req, _res, next) => {
  if (req.body && Object.keys(req.body).length) req.body = cleanValue(req.body);
  if (req.params && Object.keys(req.params).length) req.params = cleanValue(req.params);
  next();
};

export const xssSanitizeRequest = (req, _res, next) => {
  if (req.body && Object.keys(req.body).length) req.body = cleanValue(req.body);
  next();
};
