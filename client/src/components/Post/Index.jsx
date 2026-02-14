import Input from "./Input";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { createPost } from "../../api/postActions";

const Post = () => {
  const [formData, setFormData] = useState({
    title: "",
    mountain: "",
    hikingDate: "",
    message: "",
    tags: "",
    selectedFile: "",
  });
  const [preview, setPreview] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = JSON.parse(localStorage.getItem("profile"));

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) convertToBase64(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) convertToBase64(file);
  };

  const convertToBase64 = (file) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = () => {
      setPreview(reader.result);
      setFormData((prev) => ({ ...prev, selectedFile: reader.result }));
    };
  };

  const removePhoto = () => {
    setPreview(null);
    setFormData((prev) => ({ ...prev, selectedFile: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!user) return;

    const postData = {
      ...formData,
      tags: formData.tags
        ? formData.tags.split(",").map((t) => t.trim()).filter(Boolean)
        : [],
    };

    dispatch(createPost(postData, navigate));
  };

  if (!user) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20 text-center">
        <svg className="w-20 h-20 mx-auto text-9/30 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
        <h2 className="text-xl font-bold text-1 mb-2">Login Diperlukan</h2>
        <p className="text-9 text-sm mb-6">Silakan login terlebih dahulu untuk membuat postingan.</p>
        <button onClick={() => navigate("/auth")} className="px-6 py-3 bg-3 text-1 font-bold rounded-xl cursor-pointer">
          Login Sekarang
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-9 hover:text-1 transition-colors mb-4 cursor-pointer"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Kembali
        </button>
        <h1 className="text-3xl font-bold text-1">Upload Foto Pendakian</h1>
        <p className="text-9 mt-2">Bagikan momen terbaikmu di puncak gunung</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Photo Upload */}
        <div className="bg-2 rounded-2xl shadow-sm border border-5 p-6">
          <label className="block text-sm font-semibold text-1 mb-3">
            Foto Pendakian *
          </label>

          {preview ? (
            <div className="relative rounded-xl overflow-hidden">
              <img src={preview} alt="Preview" className="w-full max-h-96 object-cover rounded-xl" />
              <button
                type="button"
                onClick={removePhoto}
                className="absolute top-3 right-3 bg-1/70 backdrop-blur-sm text-2 p-2 rounded-full hover:bg-red-500 transition-colors cursor-pointer"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ) : (
            <div
              className={`border-2 border-dashed rounded-xl p-10 text-center transition-colors cursor-pointer ${
                dragActive ? "border-3 bg-3/5" : "border-5 hover:border-3"
              }`}
              onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
              onDragLeave={() => setDragActive(false)}
              onDrop={handleDrop}
              onClick={() => document.getElementById("fileInput").click()}
            >
              <svg className="w-16 h-16 mx-auto text-9/40 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p className="text-1 font-semibold mb-1">Klik atau drag foto ke sini</p>
              <p className="text-9 text-sm">JPG, PNG, WEBP (max 10MB)</p>
              <input
                id="fileInput"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
              />
            </div>
          )}
        </div>

        {/* Details */}
        <div className="bg-2 rounded-2xl shadow-sm border border-5 p-6 space-y-5">
          <Input
            name="title"
            title="Judul *"
            type="text"
            placeholder="Sunrise di Puncak Mahameru"
            handleChange={handleChange}
            value={formData.title}
          />
          <Input
            name="mountain"
            title="Nama Gunung *"
            type="text"
            placeholder="Gunung Semeru"
            handleChange={handleChange}
            value={formData.mountain}
          />
          <Input
            name="hikingDate"
            title="Tanggal Pendakian"
            type="date"
            placeholder=""
            handleChange={handleChange}
            value={formData.hikingDate}
          />
          <Input
            name="message"
            title="Cerita"
            type="textarea"
            placeholder="Ceritakan pengalamanmu mendaki gunung ini..."
            handleChange={handleChange}
            value={formData.message}
          />
          <Input
            name="tags"
            title="Tags"
            type="text"
            placeholder="semeru, sunrise, jawa timur"
            handleChange={handleChange}
            value={formData.tags}
          />
          <p className="text-xs text-9">Pisahkan tags dengan koma</p>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            type="submit"
            disabled={!formData.title || !formData.mountain || !formData.selectedFile}
            className="flex-1 py-3.5 bg-gradient-to-r from-3 to-8 text-1 font-bold rounded-xl hover:shadow-lg hover:shadow-3/30 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
          >
            Posting
          </button>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-6 py-3.5 border border-5 text-9 font-medium rounded-xl hover:bg-4 transition-all duration-200 cursor-pointer"
          >
            Batal
          </button>
        </div>
      </form>
    </div>
  );
};

export default Post;
