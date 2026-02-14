import {
  FETCH_ALL,
  FETCH_FOLLOWING,
  FETCH_MINE,
  CREATE,
  UPDATE,
  DELETE,
  LIKE,
  FOLLOW,
  SET_FOLLOWING_LIST,
} from "../constants/actionTypes.js";
import * as api from "./postApi.js";

export const getPosts = () => async (dispatch) => {
  try {
    const { data } = await api.fetchPosts();
    dispatch({ type: FETCH_ALL, payload: data });
  } catch (error) {
    console.error("Error fetching posts:", error);
  }
};

export const getFollowingPosts = () => async (dispatch) => {
  try {
    const { data } = await api.fetchFollowingPosts();
    dispatch({ type: FETCH_FOLLOWING, payload: data });
  } catch (error) {
    console.error("Error fetching following posts:", error);
  }
};

export const getMyPosts = () => async (dispatch) => {
  try {
    const { data } = await api.fetchMyPosts();
    dispatch({ type: FETCH_MINE, payload: data });
  } catch (error) {
    console.error("Error fetching my posts:", error);
  }
};

export const createPost = (post, navigate) => async (dispatch) => {
  try {
    const { data } = await api.createPost(post);
    dispatch({ type: CREATE, payload: data });
    if (navigate) navigate("/");
  } catch (error) {
    console.error("Error creating post:", error);
  }
};

export const updatePost = (id, post) => async (dispatch) => {
  try {
    const { data } = await api.updatePost(id, post);
    dispatch({ type: UPDATE, payload: data });
  } catch (error) {
    console.error("Error updating post:", error);
  }
};

export const deletePost = (id) => async (dispatch) => {
  try {
    await api.deletePost(id);
    dispatch({ type: DELETE, payload: id });
  } catch (error) {
    console.error("Error deleting post:", error);
  }
};

export const likePost = (id) => async (dispatch) => {
  try {
    const { data } = await api.likePost(id);
    dispatch({ type: LIKE, payload: data });
  } catch (error) {
    console.error("Error liking post:", error);
  }
};

export const followUser = (id) => async (dispatch) => {
  try {
    const { data } = await api.followUser(id);
    dispatch({ type: FOLLOW, payload: data });
  } catch (error) {
    console.error("Error following user:", error);
  }
};

export const fetchFollowingList = () => async (dispatch) => {
  try {
    const { data } = await api.getFollowing();
    dispatch({ type: SET_FOLLOWING_LIST, payload: data });
  } catch (error) {
    console.error("Error fetching following list:", error);
  }
};
