import { combineReducers } from "@reduxjs/toolkit";
import posts from "./postsReducer";
import auth from "./authReducer";

export const reducers = combineReducers({ posts, auth });
