import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getPosts,
  getFollowingPosts,
  likePost,
  followUser,
  fetchFollowingList,
} from "../../api/postActions";
import heroBanner from "../../asset/hero_banner.jpg";

const Home = () => {
  const [user] = useState(JSON.parse(localStorage.getItem("profile")));
  const [activeTab, setActiveTab] = useState("global");
  const dispatch = useDispatch();
  const { posts, followingPosts, followingList } = useSelector(
    (state) => state.posts
  );

  useEffect(() => {
    dispatch(getPosts());
    if (user) {
      dispatch(fetchFollowingList());
    }
  }, [dispatch]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (activeTab === "following" && user) {
      dispatch(getFollowingPosts());
    }
  }, [activeTab, dispatch]); // eslint-disable-line react-hooks/exhaustive-deps

  const activePosts = activeTab === "following" ? followingPosts : posts;
  const userId = user?.result?.sub || user?.result?.id;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-2xl p-8 md:p-14 mb-10 shadow-xl">
        <img
          src={heroBanner}
          alt="Hero Banner"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-1/80 via-1/50 to-transparent" />
        <div className="relative z-10">
          <h1 className="text-3xl md:text-5xl font-staatliches text-2 tracking-wide mb-3">
            {user
              ? `Selamat Datang, ${user.result.name}!`
              : "History Pendaki"}
          </h1>
          <p className="text-2/70 text-base md:text-lg max-w-2xl mb-6 leading-relaxed">
            Bagikan foto pendakianmu dan lihat cerita dari pendaki lainnya.
          </p>
          <Link
            to="/post"
            className="inline-flex items-center gap-2 px-6 py-3 bg-3 text-1 font-bold rounded-xl hover:bg-8 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Upload Foto Pendakian
          </Link>
        </div>
      </div>

      {/* Toggle Switch */}
      <div className="flex items-center gap-2 mb-6">
        <div className="bg-4 rounded-xl p-1 flex gap-1">
          <button
            onClick={() => setActiveTab("global")}
            className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer ${
              activeTab === "global"
                ? "bg-2 text-1 shadow-sm"
                : "text-9 hover:text-1"
            }`}
          >
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Global
            </span>
          </button>
          <button
            onClick={() => {
              if (!user) return;
              setActiveTab("following");
            }}
            disabled={!user}
            className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer ${
              activeTab === "following"
                ? "bg-2 text-1 shadow-sm"
                : "text-9 hover:text-1"
            } ${!user ? "opacity-40 cursor-not-allowed" : ""}`}
          >
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Following
            </span>
          </button>
        </div>
      </div>

      {/* Feed */}
      {activePosts.length === 0 ? (
        <div className="bg-2 rounded-2xl shadow-sm border border-5 p-16 text-center">
          <svg className="w-20 h-20 mx-auto text-9/30 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <p className="text-9 text-lg mb-1">
            {activeTab === "following"
              ? "Belum ada postingan dari orang yang kamu follow"
              : "Belum ada postingan"}
          </p>
          <p className="text-9/60 text-sm">
            {activeTab === "following"
              ? "Follow pendaki lain untuk melihat postingan mereka di sini!"
              : "Jadilah yang pertama membagikan foto pendakianmu!"}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activePosts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              user={user}
              userId={userId}
              followingList={followingList}
              onLike={() => dispatch(likePost(post.id))}
              onFollow={() => dispatch(followUser(post.creator))}
            />
          ))}
        </div>
      )}
    </div>
  );
};

// eslint-disable-next-line react/prop-types
const PostCard = ({ post, user, userId, followingList, onLike, onFollow }) => {
  const isLiked = (post.likes || []).includes(String(userId));
  const likeCount = (post.likes || []).length;
  const isOwnPost = String(userId) === String(post.creator);
  const isFollowing = followingList.includes(Number(post.creator));

  return (
    <div className="bg-2 rounded-2xl shadow-sm border border-5 overflow-hidden hover:shadow-lg transition-all duration-300 group">
      {/* Photo */}
      {post.selectedFile && (
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={post.selectedFile}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {post.mountain && (
            <div className="absolute top-3 left-3 bg-1/70 backdrop-blur-sm text-2 text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21l6-6m0 0l4-8 4 8m-8 0h8M21 21l-6-6" />
              </svg>
              {post.mountain}
            </div>
          )}
        </div>
      )}

      {/* Content */}
      <div className="p-5">
        {/* User info + Follow button */}
        <div className="flex items-center gap-3 mb-3">
          {post.creatorPicture ? (
            <img src={post.creatorPicture} alt="" className="w-9 h-9 rounded-full object-cover ring-2 ring-5" />
          ) : (
            <div className="w-9 h-9 rounded-full bg-5 flex items-center justify-center text-1 font-bold text-sm">
              {(post.creatorName || "?").charAt(0).toUpperCase()}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-1 truncate">{post.creatorName || "Pendaki"}</p>
            {post.hikingDate && (
              <p className="text-xs text-9">
                {new Date(post.hikingDate).toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            )}
          </div>
          {/* Follow button */}
          {user && !isOwnPost && (
            <button
              onClick={onFollow}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200 cursor-pointer ${
                isFollowing
                  ? "bg-4 text-9 hover:bg-red-50 hover:text-red-500"
                  : "bg-3 text-1 hover:bg-8"
              }`}
            >
              {isFollowing ? "Unfollow" : "Follow"}
            </button>
          )}
        </div>

        {/* Title & message */}
        <h3 className="font-bold text-1 text-lg mb-1 leading-tight">{post.title}</h3>
        {post.message && (
          <p className="text-9 text-sm line-clamp-2 mb-3">{post.message}</p>
        )}

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {post.tags.map((tag, i) => (
              <span key={i} className="text-xs bg-5 text-6 px-2.5 py-1 rounded-full font-medium">
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-4 pt-3 border-t border-5">
          <button
            onClick={onLike}
            disabled={!user}
            className={`flex items-center gap-1.5 text-sm font-medium transition-all cursor-pointer ${
              isLiked
                ? "text-red-500"
                : "text-9 hover:text-red-500"
            } ${!user ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            <svg
              className="w-5 h-5"
              fill={isLiked ? "currentColor" : "none"}
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
            {likeCount > 0 && likeCount}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
