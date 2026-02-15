import Input from "./Input";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { signin, signup } from "../../api/authAPI";
import { googleLogin } from "../../api/postApi";
import { jwtDecode } from "jwt-decode";

const initialState = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

const Auth = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState(initialState);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSignUp) {
      dispatch(signup(formData, navigate));
    } else {
      dispatch(signin(formData, navigate));
    }
  };

  const handleSwitch = () => {
    setIsSignUp((prev) => !prev);
  };

  const handleGoogleSuccess = async (res) => {
    const decoded = jwtDecode(res.credential);

    try {
      // Send to server to create/link account in DB
      const { data } = await googleLogin({
        email: decoded.email,
        name: decoded.name,
        googleId: decoded.sub,
        picture: decoded.picture,
      });

      dispatch({ type: "AUTH", data });
      navigate("/");
    } catch (error) {
      console.error("Google Login Error: ", error);
    }
  };

  const handleGoogleError = (err) => {
    console.error("Google Login Error: ", err);
  };

  return (
    <div className="min-h-[calc(100vh-140px)] flex items-center justify-center px-4 py-12 bg-gradient-to-br from-1 via-6 to-1">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-3/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-8/5 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-md relative">
        {/* Card */}
        <div className="bg-2 rounded-2xl shadow-2xl p-8 md:p-10">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-3 to-8 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <svg
                className="w-8 h-8 text-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-1">
              {isSignUp ? "Buat Akun" : "Selamat Datang"}
            </h2>
            <p className="text-9 text-sm mt-2">
              {isSignUp
                ? "Daftar untuk mulai mencatat pendakianmu"
                : "Masuk ke akun pendaki kamu"}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            {isSignUp && (
              <Input
                name="name"
                title="Nama"
                type="text"
                placeholder="Nama lengkap"
                handleChange={handleChange}
              />
            )}
            <Input
              name="email"
              title="Email"
              type="email"
              placeholder="email@example.com"
              handleChange={handleChange}
            />
            <Input
              name="password"
              title="Password"
              type="password"
              placeholder="••••••••"
              handleChange={handleChange}
            />
            {isSignUp && (
              <Input
                name="confirmPassword"
                title="Konfirmasi Password"
                type="password"
                placeholder="••••••••"
                handleChange={handleChange}
              />
            )}

            {!isSignUp && (
              <div className="flex items-center justify-between mb-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-5 text-3 focus:ring-3"
                  />
                  <span className="text-sm text-9">Ingat saya</span>
                </label>
                <a
                  href="#"
                  className="text-sm text-6 hover:text-3 transition-colors"
                >
                  Lupa password?
                </a>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-3 to-8 text-1 font-bold rounded-xl hover:shadow-lg hover:shadow-3/30 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
            >
              {isSignUp ? "Daftar" : "Masuk"}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-5" />
            <span className="text-xs text-9 uppercase tracking-wider">
              atau
            </span>
            <div className="flex-1 h-px bg-5" />
          </div>

          {/* Google Auth */}
          <div className="flex justify-center">
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={handleGoogleError}
              shape="rectangular"
              size="large"
              width="100%"
            />
          </div>

          {/* Switch Mode */}
          <p className="text-sm text-center text-9 mt-6">
            {isSignUp ? "Sudah punya akun? " : "Belum punya akun? "}
            <button
              onClick={handleSwitch}
              className="text-6 font-semibold hover:text-3 transition-colors cursor-pointer"
            >
              {isSignUp ? "Masuk" : "Daftar"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;
