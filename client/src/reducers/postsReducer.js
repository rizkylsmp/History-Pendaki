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

const initialState = {
  posts: [],
  followingPosts: [],
  myPosts: [],
  followingList: [],
};

export default (state = initialState, action) => {
  switch (action.type) {
    case FETCH_ALL:
      return { ...state, posts: action.payload };
    case FETCH_FOLLOWING:
      return { ...state, followingPosts: action.payload };
    case FETCH_MINE:
      return { ...state, myPosts: action.payload };
    case SET_FOLLOWING_LIST:
      return { ...state, followingList: action.payload };
    case FOLLOW:
      return {
        ...state,
        followingList: action.payload.followed
          ? [...state.followingList, action.payload.followingId]
          : state.followingList.filter((id) => id !== action.payload.followingId),
      };
    case LIKE:
      return {
        ...state,
        posts: state.posts.map((post) =>
          post.id === action.payload.id ? action.payload : post
        ),
        followingPosts: state.followingPosts.map((post) =>
          post.id === action.payload.id ? action.payload : post
        ),
      };
    case CREATE:
      return {
        ...state,
        posts: [action.payload, ...state.posts],
        myPosts: [action.payload, ...state.myPosts],
      };
    case UPDATE:
      return {
        ...state,
        posts: state.posts.map((post) =>
          post.id === action.payload.id ? action.payload : post
        ),
        myPosts: state.myPosts.map((post) =>
          post.id === action.payload.id ? action.payload : post
        ),
      };
    case DELETE:
      return {
        ...state,
        posts: state.posts.filter((post) => post.id !== action.payload),
        myPosts: state.myPosts.filter((post) => post.id !== action.payload),
      };
    default:
      return state;
  }
};
