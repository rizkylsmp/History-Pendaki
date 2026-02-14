import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { googleLogout } from "@react-oauth/google";

const Navbar = () => {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("profile")));
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setUser(JSON.parse(localStorage.getItem("profile")));
  }, [location]);

  const logout = () => {
    googleLogout();
    localStorage.removeItem("profile");
    setUser(null);
    navigate("/auth");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-1 sticky top-0 z-50 shadow-lg shadow-black/20">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-3 rounded-xl flex items-center justify-center text-1 font-bold text-lg transition-transform group-hover:scale-110">
              HP
            </div>
            <span className="text-2 font-staatliches text-2xl tracking-wider hidden sm:block">
              History Pendaki
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-2">
            <NavLink to="/" label="Home" active={isActive("/")} />
            <NavLink
              to="/mypost"
              label="My Post"
              active={isActive("/mypost")}
            />
          </div>

          {/* User / Auth */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3">
                  {user.result.picture ? (
                    <img
                      src={user.result.picture}
                      className="w-9 h-9 rounded-full ring-2 ring-3 object-cover"
                      alt="avatar"
                    />
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-6 flex items-center justify-center text-2 font-semibold text-sm">
                      {user.result.name?.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <span className="text-2 text-sm font-medium">
                    {user.result.name}
                  </span>
                </div>
                <button
                  onClick={logout}
                  className="px-4 py-2 text-sm font-medium text-2 border border-2/20 rounded-lg hover:bg-2/10 transition-all duration-200 cursor-pointer"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/auth"
                className="px-5 py-2.5 bg-3 text-1 font-semibold text-sm rounded-lg hover:bg-8 transition-all duration-200 shadow-md hover:shadow-lg"
              >
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-2 p-2 cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-2/10 space-y-2">
            <MobileNavLink
              to="/"
              label="Home"
              active={isActive("/")}
              onClick={() => setMenuOpen(false)}
            />
            <MobileNavLink
              to="/mypost"
              label="My Post"
              active={isActive("/mypost")}
              onClick={() => setMenuOpen(false)}
            />
            <div className="pt-3 border-t border-2/10">
              {user ? (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {user.result.picture ? (
                      <img
                        src={user.result.picture}
                        className="w-8 h-8 rounded-full ring-2 ring-3"
                        alt="avatar"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-6 flex items-center justify-center text-2 font-semibold text-xs">
                        {user.result.name?.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <span className="text-2 text-sm">{user.result.name}</span>
                  </div>
                  <button
                    onClick={logout}
                    className="text-sm text-red-400 hover:text-red-300 cursor-pointer"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <Link
                  to="/auth"
                  onClick={() => setMenuOpen(false)}
                  className="block w-full text-center px-4 py-2.5 bg-3 text-1 font-semibold text-sm rounded-lg"
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

// eslint-disable-next-line react/prop-types
const NavLink = ({ to, label, active }) => (
  <Link
    to={to}
    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
      active
        ? "bg-3 text-1"
        : "text-2/70 hover:text-2 hover:bg-2/10"
    }`}
  >
    {label}
  </Link>
);

// eslint-disable-next-line react/prop-types
const MobileNavLink = ({ to, label, active, onClick }) => (
  <Link
    to={to}
    onClick={onClick}
    className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
      active
        ? "bg-3 text-1"
        : "text-2/70 hover:text-2 hover:bg-2/10"
    }`}
  >
    {label}
  </Link>
);

export default Navbar;
