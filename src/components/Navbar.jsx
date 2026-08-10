import { useContext, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMenu = () => setMobileMenuOpen((prev) => !prev);

  const handleLogout = () => {
    logout();
    navigate("/");
    setMobileMenuOpen(false);
  };

  // Helper to apply active underline style
  const getLinkStyle = (path) => {
    const isActive = location.pathname === path;
    return `relative py-1 text-sm font-medium transition-colors duration-200 ${
      isActive
        ? "text-white border-b-2 border-slate-300 pb-1"
        : "text-slate-400 hover:text-white"
    }`;
  };

  return (
    <nav className="bg-[#0b1320] border-b border-slate-800/80 px-6 py-3 sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Left Section: Logo & Nav Links */}
        <div className="flex items-center gap-8">
          <Link
            to={user ? "/home" : "/"}
            className="text-white font-bold text-xl md:text-2xl tracking-tight hover:opacity-90 transition-opacity"
          >
            ConnectSphere
          </Link>

          {/* Center/Left Links (Desktop) */}
          {user && (
            <div className="hidden md:flex items-center gap-6">
              <Link to="/home" className={getLinkStyle("/home")}>
                Home
              </Link>
              <Link to="/jobs" className={getLinkStyle("/jobs")}>
                Jobs
              </Link>
              <Link
                to={`/profile/${user._id || ""}`}
                className={getLinkStyle(`/profile/${user._id}`)}
              >
                Profile
              </Link>
            </div>
          )}
        </div>

        {/* Right Action Buttons & Profile Avatar (Desktop) */}
        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <>
              <Link
                to="/create-post"
                className="bg-[#8baef8] hover:bg-[#7a9ce3] text-slate-950 font-semibold text-xs px-4 py-2 rounded-lg transition-all active:scale-95 shadow-sm"
                title="Create Post"
              >
                Create Post
              </Link>

              <button
                onClick={handleLogout}
                className="text-slate-300 hover:text-white text-xs font-semibold px-4 py-2 rounded-lg border border-slate-700 hover:border-slate-500 bg-[#121c2d] hover:bg-slate-800 transition-all"
              >
                Logout
              </button>

              <Link to={`/profile/${user._id || ""}`} className="ml-1">
                <img
                  src="/user-image.png"
                  alt="Profile"
                  className="w-9 h-9 rounded-full object-cover border border-slate-700/60 hover:opacity-90 transition-opacity"
                />
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-slate-300 hover:text-white text-xs font-semibold px-4 py-2 rounded-lg border border-slate-700 hover:border-slate-500 bg-[#121c2d] transition-all"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-[#8baef8] hover:bg-[#7a9ce3] text-slate-950 font-semibold text-xs px-4 py-2 rounded-lg transition-all active:scale-95"
              >
                Signup
              </Link>
            </>
          )}
        </div>

        {/* Hamburger Icon for Mobile */}
        <div className="md:hidden">
          <button
            onClick={toggleMenu}
            className="text-2xl text-slate-300 hover:text-white p-1 rounded-md hover:bg-slate-800 transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-[#0b1320] border-b border-slate-800 shadow-2xl md:hidden px-6 py-5 z-50">
          <div className="flex flex-col gap-4">
            {user ? (
              <>
                <Link
                  to="/home"
                  onClick={toggleMenu}
                  className="text-slate-200 hover:text-cyan-400 font-medium py-1"
                >
                  Home
                </Link>
                <Link
                  to="/jobs"
                  onClick={toggleMenu}
                  className="text-slate-200 hover:text-cyan-400 font-medium py-1"
                >
                  Jobs
                </Link>
                <Link
                  to={`/profile/${user._id}`}
                  onClick={toggleMenu}
                  className="text-slate-200 hover:text-cyan-400 font-medium py-1"
                >
                  Profile
                </Link>

                <div className="pt-2 border-t border-slate-800 flex flex-col gap-3">
                  <Link
                    to="/create-post"
                    onClick={toggleMenu}
                    className="bg-[#8baef8] hover:bg-[#7a9ce3] text-slate-950 text-center py-2 rounded-lg font-semibold text-sm"
                  >
                    Create Post
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-center text-slate-300 hover:text-white border border-slate-700 py-2 rounded-lg font-semibold text-sm"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <div className="flex flex-col gap-3">
                <Link
                  to="/login"
                  onClick={toggleMenu}
                  className="text-center text-slate-200 hover:bg-slate-800 py-2 rounded-lg font-medium border border-slate-700"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={toggleMenu}
                  className="text-center bg-[#8baef8] text-slate-950 py-2 rounded-lg font-semibold"
                >
                  Signup
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
