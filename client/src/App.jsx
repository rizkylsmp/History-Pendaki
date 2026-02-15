import { BrowserRouter, Routes, Route } from "react-router-dom";
import MyPostPage from "./pages/MyPostPage";
import AuthPage from "./pages/AuthPage";
import HomePage from "./pages/HomePage";
import PostPage from "./pages/PostPage";
import ProfilePage from "./pages/ProfilePage";
import SettingPage from "./pages/SettingPage";
import VerifyPage from "./pages/VerifyPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/mypost" element={<MyPostPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/post" element={<PostPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/setting" element={<SettingPage />} />
        <Route path="/verify/:token" element={<VerifyPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
