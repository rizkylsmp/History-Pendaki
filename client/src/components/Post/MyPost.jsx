import { Link } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getMyPosts, deletePost } from "../../api/postActions";

const MyPost = () => {
  const dispatch = useDispatch();
  const { myPosts } = useSelector((state) => state.posts);
  const user = JSON.parse(localStorage.getItem("profile"));

  useEffect(() => {
    if (user) dispatch(getMyPosts());
  }, [dispatch]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <svg className="w-20 h-20 mx-auto text-9/30 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
        <h2 className="text-xl font-bold text-1 mb-2">Login Diperlukan</h2>
        <p className="text-9 text-sm mb-6">Login untuk melihat postingan kamu.</p>
        <Link to="/auth" className="px-6 py-3 bg-3 text-1 font-bold rounded-xl">
          Login Sekarang
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-1">Postingan Saya</h1>
          <p className="text-9 mt-1">
            {myPosts.length > 0
              ? `${myPosts.length} foto pendakian`
              : "Belum ada postingan"}
          </p>
        </div>
        <Link
          to="/post"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-3 text-1 font-semibold text-sm rounded-xl hover:bg-8 transition-all duration-200 shadow-md"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Upload Foto
        </Link>
      </div>

      {myPosts.length === 0 ? (
        /* Empty State */
        <div className="bg-2 rounded-2xl shadow-sm border border-5 p-16 text-center">
          <div className="max-w-sm mx-auto">
            <svg className="w-24 h-24 mx-auto text-9/30 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <h3 className="text-xl font-semibold text-1 mb-2">Belum ada foto</h3>
            <p className="text-9 text-sm mb-6">
              Upload foto pendakian pertamamu dan mulai dokumentasikan perjalananmu.
            </p>
            <Link
              to="/post"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-3 to-8 text-1 font-bold rounded-xl hover:shadow-lg transition-all duration-300"
            >
              Upload Foto Pertama
            </Link>
          </div>
        </div>
      ) : (
        /* Photo Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {myPosts.map((post) => (
            <MyPostCard
              key={post.id}
              post={post}
              onDelete={() => dispatch(deletePost(post.id))}
            />
          ))}
        </div>
      )}
    </div>
  );
};

// eslint-disable-next-line react/prop-types
const MyPostCard = ({ post, onDelete }) => {
  const likeCount = (post.likes || []).length;

  return (
    <div className="bg-2 rounded-2xl shadow-sm border border-5 overflow-hidden group hover:shadow-lg transition-all duration-300">
      {/* Photo */}
      {post.selectedFile && (
        <div className="relative aspect-square overflow-hidden">
          <img
            src={post.selectedFile}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute bottom-4 left-4 right-4">
              <div className="flex items-center gap-4 text-2">
                <span className="flex items-center gap-1.5 text-sm">
                  <svg className="w-5 h-5" fill="currentColor" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  {likeCount}
                </span>
              </div>
            </div>
          </div>

          {/* Mountain badge */}
          {post.mountain && (
            <div className="absolute top-3 left-3 bg-1/70 backdrop-blur-sm text-2 text-xs font-semibold px-3 py-1.5 rounded-full">
              {post.mountain}
            </div>
          )}
        </div>
      )}

      {/* Info */}
      <div className="p-4">
        <h3 className="font-bold text-1 truncate">{post.title}</h3>
        {post.hikingDate && (
          <p className="text-xs text-9 mt-1">
            {new Date(post.hikingDate).toLocaleDateString("id-ID", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-5">
          <span className="text-xs text-9 flex items-center gap-1">
            <svg className="w-4 h-4 text-red-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            {likeCount} suka
          </span>
          <button
            onClick={onDelete}
            className="text-xs text-red-400 hover:text-red-600 font-medium transition-colors cursor-pointer"
          >
            Hapus
          </button>
        </div>
      </div>
    </div>
  );
};

export default MyPost;
