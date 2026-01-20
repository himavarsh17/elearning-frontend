import { Link, useNavigate } from "react-router-dom";
import { useContext, useState, useEffect, useRef } from "react";
import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";

const Navbar = () => {
  const { user, logout, loading } = useContext(AuthContext);
  const { theme, toggleTheme } = useContext(ThemeContext);

  const [open, setOpen] = useState(false);
  const profileRef = useRef(null);
  const navigate = useNavigate();

  /* ================= CLOSE DROPDOWN ON OUTSIDE CLICK ================= */
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  if (loading) return null;

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <nav className="bg-gray-900 dark:bg-gray-800 text-white px-6 py-4 flex justify-between items-center shadow-md">
        <Link to="/" className="text-xl font-bold">
          MHA E-Learning
        </Link>

        <div className="flex items-center gap-4 relative">
          <Link to="/" className="hover:text-blue-400">
            Courses
          </Link>

          {/* 🌙 DARK MODE */}
          <button
            onClick={toggleTheme}
            className="px-3 py-1 rounded bg-gray-700 hover:bg-gray-600"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>

          {!user ? (
            <>
              <Link to="/login">Login</Link>
              <Link
                to="/signup"
                className="bg-blue-600 px-3 py-1 rounded hover:bg-blue-700"
              >
                Signup
              </Link>
            </>
          ) : (
            /* 👇 WRAPPER REF (IMPORTANT) */
            <div className="relative" ref={profileRef}>
              {/* PROFILE ICON */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setOpen((prev) => !prev);
                }}
                className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold text-lg hover:bg-blue-700"
              >
                {user.name?.charAt(0).toUpperCase()}
              </button>

              {/* DROPDOWN */}
              {open && (
                <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-900 text-black dark:text-white rounded-lg shadow-lg z-50 overflow-hidden">
                  <div className="px-4 py-3 border-b dark:border-gray-700 font-semibold bg-gray-100 dark:bg-gray-800">
                    {user.name}
                  </div>

                  <button
                    onClick={() => {
                      navigate("/dashboard");
                      setOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    My Courses
                  </button>

                  <button
                    onClick={() => {
                      navigate("/dashboard");
                      setOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    Certificates
                  </button>

                  {user.role === "admin" && (
                    <button
                      onClick={() => {
                        navigate("/admin/users");
                        setOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      Users & Enrollments
                    </button>
                  )}

                  <button
                    onClick={() => {
                      logout();
                      setOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>

      {/* HELLO USER */}
      {user && (
        <div className="bg-gray-100 dark:bg-gray-900 py-5">
          <h1 className="text-center text-4xl font-extrabold text-gray-800 dark:text-white">
            Hello {user.name}
          </h1>
        </div>
      )}
    </>
  );
};

export default Navbar;
