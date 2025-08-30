import { BrowserRouter, Routes, Route } from "react-router-dom";
import MyPostPage from "./pages/MyPostPage";
import AuthPage from "./pages/AuthPage";
import HomePage from "./pages/HomePage";
import PostPage from "./pages/PostPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/mypost" element={<MyPostPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/post" element={<PostPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
