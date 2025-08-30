import Input from "./Input";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { signin, signup } from "../../api/authAPI";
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
    console.log(formData);

    if (isSignUp) {
      dispatch(signup(formData, navigate));
    } else {
      dispatch(signin(formData, navigate));
    }
  };

  const handleSwitch = () => {
    setIsSignUp((prevIsSignUp) => !prevIsSignUp);
  };

  const handleGoogleSuccess = async (res) => {
    const decoded = jwtDecode(res.credential);
    const result = decoded;
    const token = res?.credential;
    console.log(result, token);

    try {
      dispatch({ type: "AUTH", data: { result, token } });
      navigate("/");
    } catch (error) {
      console.error("Google Login Error: ", error);
    }
  };

  const handleGoogleError = (err) => {
    console.error("Google Login Error: ", err);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-1">
      <div className="w-full max-w-md p-8 space-y-6 bg-5 rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold text-center text-gray-800">
          {isSignUp ? "Create Account" : "Welcome Back"}
        </h2>
        <p className="text-sm text-center text-gray-500">
          {isSignUp ? "Sign Up your account" : "Sign In to access your account"}
        </p>
        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div>
            {isSignUp ? (
              <Input
                name="name"
                title="Nama"
                type="text"
                placeholder="Kirigaya Kazuto"
                handleChange={handleChange}
              />
            ) : (
              ""
            )}
            <Input
              name="email"
              title="E-mail"
              type="email"
              placeholder="you@example"
              handleChange={handleChange}
            />
            <Input
              name="password"
              title="Password"
              type="password"
              placeholder="••••••••"
              handleChange={handleChange}
            />
            {isSignUp ? (
              <Input
                name="confirmPassword"
                title="Cofirmation Password"
                type="password"
                placeholder="••••••••"
                handleChange={handleChange}
              />
            ) : (
              ""
            )}
          </div>
          <div className="flex items-center justify-between">
            <label className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
              />
              <span className="ml-2 text-sm text-gray-600">Remember me</span>
            </label>
            <a href="#" className="text-sm text-indigo-600 hover:underline">
              Forgot password?
            </a>
          </div>
          <button
            type="submit"
            className="w-full px-4 py-2 text-white bg-3 rounded hover:ring-3 focus:ring-3 focus:ring-opacity-50"
          >
            {isSignUp ? "Sign Up" : "Sign In"}
          </button>
        </form>

        {/* GOOGLE AUTH */}
        <GoogleLogin
          onSuccess={handleGoogleSuccess}
          onError={handleGoogleError}
        />

        {/* SWITCH MODE */}
        <p className="text-sm text-center text-gray-600">
          {isSignUp ? "Have an account? " : `Don't have an account? `}
          <button
            onClick={handleSwitch}
            className="text-indigo-600 hover:underline"
          >
            {isSignUp ? "Sign in" : "Sign up"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Auth;
