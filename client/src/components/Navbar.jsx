import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import { googleLogout } from "@react-oauth/google";

const Navbar = () => {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("profile")));
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setUser(JSON.parse(localStorage.getItem("profile")));
    setProfileOpen(false);
  }, [location]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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
              <div className="relative" ref={profileRef}>
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-3 px-3 py-1.5 rounded-xl hover:bg-2/10 transition-all duration-200 cursor-pointer"
                >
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
                  <svg
                    className={`w-4 h-4 text-2/60 transition-transform duration-200 ${
                      profileOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {/* Profile Dropdown */}
                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-1 border border-2/10 rounded-xl shadow-xl shadow-black/20 overflow-hidden animate-dropdown z-50">
                    <div className="px-4 py-3 border-b border-2/10">
                      <p className="text-2 text-sm font-semibold">
                        {user.result.name}
                      </p>
                      <p className="text-2/50 text-xs truncate">
                        {user.result.email}
                      </p>
                    </div>
                    <div className="py-1">
                      <DropdownItem
                        to="/profile"
                        label="My Profile"
                        icon={
                          <svg
                            className="w-4 h-4"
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
                        }
                      />
                      <DropdownItem
                        to="/mypost"
                        label="My Post"
                        icon={
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
                            />
                          </svg>
                        }
                      />
                      <DropdownItem
                        to="/setting"
                        label="Setting"
                        icon={
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                            />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                          </svg>
                        }
                      />
                    </div>
                    <div className="border-t border-2/10 py-1">
                      <button
                        onClick={logout}
                        className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-400 hover:bg-red-400/10 transition-colors duration-150 cursor-pointer"
                      >
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                          />
                        </svg>
                        Logout
                      </button>
                    </div>
                  </div>
                )}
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
                <div className="space-y-2">
                  <div className="flex items-center gap-3 px-2 py-2">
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
                    <div>
                      <p className="text-2 text-sm font-medium">
                        {user.result.name}
                      </p>
                      <p className="text-2/50 text-xs">{user.result.email}</p>
                    </div>
                  </div>
                  <MobileNavLink
                    to="/profile"
                    label="My Profile"
                    active={isActive("/profile")}
                    onClick={() => setMenuOpen(false)}
                  />
                  <MobileNavLink
                    to="/mypost"
                    label="My Post"
                    active={isActive("/mypost")}
                    onClick={() => setMenuOpen(false)}
                  />
                  <MobileNavLink
                    to="/setting"
                    label="Setting"
                    active={isActive("/setting")}
                    onClick={() => setMenuOpen(false)}
                  />
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      logout();
                    }}
                    className="block w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium text-red-400 hover:bg-red-400/10 transition-all cursor-pointer"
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
      active ? "bg-3 text-1" : "text-2/70 hover:text-2 hover:bg-2/10"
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
      active ? "bg-3 text-1" : "text-2/70 hover:text-2 hover:bg-2/10"
    }`}
  >
    {label}
  </Link>
);

// eslint-disable-next-line react/prop-types
const DropdownItem = ({ to, label, icon }) => (
  <Link
    to={to}
    className="flex items-center gap-3 px-4 py-2.5 text-sm text-2/80 hover:bg-2/10 hover:text-2 transition-colors duration-150"
  >
    {icon}
    {label}
  </Link>
);

export default Navbar;
