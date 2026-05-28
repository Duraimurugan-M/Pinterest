import api from "../api/axios";

export const userService = {
  updateMe: (payload) => api.patch("/users/me", payload).then((res) => res.data),
  library: () => api.get("/users/me/library").then((res) => res.data),
};
