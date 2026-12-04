import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, User, LogOut, LayoutDashboard } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Navbar = ({ onLoginClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const isAdmin = user?.role === "admin";
  const dashboardPath = isAdmin ? "/admin" : "/dashboard";
const isAdminArea = location.pathname.startsWith("/admin");
  const toggleMenu = () => setIsOpen(!isOpen);

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate("/");
  };

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => setHasScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: "Courses", path: "/courses" },
    { name: "Interview Prep", path: "/interview-preparation" },
    { name: "Resources", path: "/resources" },
    { name: "Blog", path: "/blog" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <nav
      className={`fixed w-full bg-black shadow-lg z-50 transition-all duration-500 ${
        hasScrolled ? "shadow-green-900/20" : ""
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <span className="w-[3px] h-5 sm:h-6 md:h-7 bg-green-500 group-hover:h-8 transition-all duration-300"></span>
            <span className="text-lg sm:text-xl md:text-2xl font-extrabold tracking-tight text-white">
              Study<span className="text-green-500">Nex</span>
            </span>
          </Link>

          {/* Desktop navigation links */}
        {/* Desktop navigation links */}
{!isAdminArea && (
  <div className="hidden md:flex md:items-center md:space-x-6">
    {navLinks.map((link) => (
      <Link
        key={link.name}
        to={link.path}
        className="relative py-2 text-base font-medium tracking-wide text-gray-200 transition-all duration-300 hover:text-green-600 group"
      >
        {link.name}
        <span className="absolute inset-x-0 bottom-0 h-0.5 bg-green-600 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
      </Link>
    ))}
  </div>
)}

          {/* Desktop auth buttons */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                <Link
                  to={dashboardPath}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-600 text-gray-200 hover:bg-gray-800 transition-all"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold transition-all"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={onLoginClick}
                className="flex items-center justify-center gap-2 px-5 py-2.5 bg-green-500 text-white font-semibold text-base rounded-lg shadow-md hover:bg-green-600 hover:shadow-lg transition-all duration-300"
              >
                <User className="w-5 h-5" />
                <span>Login</span>
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2.5 rounded-full hover:bg-gray-800 transition-colors duration-300"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className="w-7 h-7 text-gray-200" />
            ) : (
              <Menu className="w-7 h-7 text-gray-200" />
            )}
          </button>
        </div>

        {/* Mobile navigation */}
        <div
          className={`md:hidden bg-black overflow-hidden transition-all duration-300 ease-in-out ${
            isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="flex flex-col space-y-2 px-4 py-3">
           {!isAdminArea &&
  navLinks.map((link) => (
    <Link
      key={link.name}
      to={link.path}
      className="block px-4 py-2 text-base font-medium text-gray-200 rounded-lg hover:bg-gray-800 hover:text-green-500 transition-all duration-300"
    >
      {link.name}
    </Link>
  ))}

            {user ? (
              <>
                <Link
                  to={dashboardPath}
                  className="flex items-center justify-center mt-2 px-4 py-2 border border-gray-600 text-gray-200 font-semibold rounded-lg hover:bg-gray-800 transition-all"
                >
                  <LayoutDashboard className="w-5 h-5 mr-2" />
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center justify-center px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-all"
                >
                  <LogOut className="w-5 h-5 mr-2" />
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  setIsOpen(false);
                  onLoginClick();
                }}
                className="flex items-center justify-center mt-2 px-4 py-2 bg-green-500 text-white font-semibold rounded-lg shadow-md hover:bg-green-600 hover:shadow-lg transition-all duration-300"
              >
                <User className="w-5 h-5 mr-2" />
                <span>Login</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;