import api from "../api/axios";

export const postService = {
  list: ({ pageParam = 1, queryKey }) => {
    const [_key, params] = queryKey;
    return api
      .get("/posts", {
        params: {
          page: pageParam,
          limit: params.limit || 18,
          category: params.category,
          tag: params.tag,
          createdBy: params.createdBy,
          savedBy: params.savedBy,
          exclude: params.exclude,
        },
      })
      .then((res) => res.data);
  },
  search: ({ pageParam = 1, queryKey }) => {
    const [_key, params] = queryKey;
    return api
      .get("/posts/search", { params: { page: pageParam, limit: 18, q: params.search, category: params.category, tag: params.tag } })
      .then((res) => res.data);
  },
  getById: (id) => api.get(`/posts/${id}`).then((res) => res.data),
  related: ({ category, exclude }) =>
    api.get("/posts", { params: { page: 1, limit: 6, category, exclude } }).then((res) => res.data),
  create: ({ formData, onUploadProgress }) =>
    api.post("/posts", formData, { headers: { "Content-Type": "multipart/form-data" }, onUploadProgress }).then((res) => res.data),
  like: (id) => api.patch(`/posts/${id}/like`).then((res) => res.data),
  save: (id) => api.patch(`/posts/${id}/save`).then((res) => res.data),
  comment: (id, text) => api.post(`/posts/${id}/comment`, { text }).then((res) => res.data),
};
