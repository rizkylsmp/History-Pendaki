import axios from "axios";

const api = axios.create({ baseURL: "http://localhost:5000" });

// Attach auth token to every request
api.interceptors.request.use((req) => {
  const profile = localStorage.getItem("profile");
  if (profile) {
    const { token } = JSON.parse(profile);
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export const signIn = (formData) => api.post("/users/signin", formData);
export const signUp = (formData) => api.post("/users/signup", formData);
export const googleLogin = (data) => api.post("/users/google", data);

export const fetchPosts = () => api.get("/posts");
export const fetchFollowingPosts = () => api.get("/posts/following");
export const fetchMyPosts = () => api.get("/posts/mine");
export const createPost = (newPost) => api.post("/posts", newPost);
export const updatePost = (id, updatedPost) =>
  api.patch(`/posts/${id}`, updatedPost);
export const deletePost = (id) => api.delete(`/posts/${id}`);
export const likePost = (id) => api.patch(`/posts/${id}/likePost`);

export const followUser = (id) => api.patch(`/users/${id}/follow`);
export const getFollowing = () => api.get("/users/following");

export const verifyEmail = (token) => api.get(`/users/verify/${token}`);
export const resendVerification = () => api.post("/users/resend-verification");
export const getVerificationStatus = () =>
  api.get("/users/verification-status");
export const getLinkedAccounts = () => api.get("/users/linked-accounts");
