import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { googleLogout } from "@react-oauth/google";

const Navbar = () => {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("profile")));
  const navigate = useNavigate();

  useEffect(() => {
    setUser(JSON.parse(localStorage.getItem("profile")));
  }, []);

  const handleLogout = () => {
    logout();
  };

  const logout = () => {
    googleLogout();
    localStorage.removeItem("profile");
    setUser(null);
    navigate("/auth");
  };

  return (
    <div className="bg-1 w-full text-2 py-5 px-10">
      <div className="flex justify-between items-center">
        <Link to="/" className="text-xl">
          LOGO
        </Link>
        <div className="flex gap-16">
          <Link to="/">HOME</Link>
          <div>MOUNTAIN</div>
          <Link to="/mypost">MY POST</Link>
        </div>
        <div>
          {user ? (
            <div className="flex gap-4 items-center">
              <img src={user.result.picture} className="w-10 rounded-full" />
              <div>{user.result.name}</div>
              <div className="border px-2 py-1">
                <button onClick={handleLogout}>LOGOUT</button>
              </div>
            </div>
          ) : (
            <Link to="/auth" className="border px-2 py-1">
              SIGN IN
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
