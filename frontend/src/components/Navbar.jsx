// import { useState, useEffect } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import { Menu, X, User, LogOut, LayoutDashboard } from "lucide-react";
// import { useAuth } from "../context/AuthContext";

// const Navbar = ({ onLoginClick }) => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [hasScrolled, setHasScrolled] = useState(false);
//   const location = useLocation();
//   const navigate = useNavigate();
//   const { user, logout } = useAuth();

//   const isAdmin = user?.role === "admin";
//   const dashboardPath = isAdmin ? "/admin" : "/dashboard";
// const isAdminArea = location.pathname.startsWith("/admin");
//   const toggleMenu = () => setIsOpen(!isOpen);

//   const handleLogout = () => {
//     logout();
//     setIsOpen(false);
//     navigate("/");
//   };

//   // Handle scroll effect
//   useEffect(() => {
//     const handleScroll = () => setHasScrolled(window.scrollY > 20);
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   // Close mobile menu when route changes
//   useEffect(() => {
//     setIsOpen(false);
//   }, [location]);

//   const navLinks = [
//     { name: "Courses", path: "/courses" },
//     { name: "Interview Prep", path: "/interview-preparation" },
//     { name: "Resources", path: "/resources" },
//     { name: "Blog", path: "/blog" },
//     { name: "Contact Us", path: "/contact" },
//   ];

//   return (
//     <nav
//       className={`fixed w-full bg-black shadow-lg z-50 transition-all duration-500 ${
//         hasScrolled ? "shadow-green-900/20" : ""
//       }`}
//     >
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-14 sm:h-16">
//           {/* Logo */}
//           <Link to="/" className="flex items-center gap-3 group">
//             <span className="w-[3px] h-5 sm:h-6 md:h-7 bg-green-500 group-hover:h-8 transition-all duration-300"></span>
//             <span className="text-lg sm:text-xl md:text-2xl font-extrabold tracking-tight text-white">
//               Study<span className="text-green-500">Nex</span>
//             </span>
//           </Link>

//           {/* Desktop navigation links */}
//         {/* Desktop navigation links */}
// {!isAdminArea && (
//   <div className="hidden md:flex md:items-center md:space-x-6">
//     {navLinks.map((link) => (
//       <Link
//         key={link.name}
//         to={link.path}
//         className="relative py-2 text-base font-medium tracking-wide text-gray-200 transition-all duration-300 hover:text-green-600 group"
//       >
//         {link.name}
//         <span className="absolute inset-x-0 bottom-0 h-0.5 bg-green-600 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
//       </Link>
//     ))}
//   </div>
// )}

//           {/* Desktop auth buttons */}
//           <div className="hidden md:flex items-center gap-3">
//             {user ? (
//               <>
//                 <Link
//                   to={dashboardPath}
//                   className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-600 text-gray-200 hover:bg-gray-800 transition-all"
//                 >
//                   <LayoutDashboard className="w-4 h-4" />
//                   Dashboard
//                 </Link>
//                 <button
//                   onClick={handleLogout}
//                   className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold transition-all"
//                 >
//                   <LogOut className="w-4 h-4" />
//                   Logout
//                 </button>
//               </>
//             ) : (
//               <button
//                 onClick={onLoginClick}
//                 className="flex items-center justify-center gap-2 px-5 py-2.5 bg-green-500 text-white font-semibold text-base rounded-lg shadow-md hover:bg-green-600 hover:shadow-lg transition-all duration-300"
//               >
//                 <User className="w-5 h-5" />
//                 <span>Login</span>
//               </button>
//             )}
//           </div>

//           {/* Mobile menu button */}
//           <button
//             onClick={toggleMenu}
//             className="md:hidden p-2.5 rounded-full hover:bg-gray-800 transition-colors duration-300"
//             aria-label="Toggle menu"
//           >
//             {isOpen ? (
//               <X className="w-7 h-7 text-gray-200" />
//             ) : (
//               <Menu className="w-7 h-7 text-gray-200" />
//             )}
//           </button>
//         </div>

//         {/* Mobile navigation */}
//         <div
//           className={`md:hidden bg-black overflow-hidden transition-all duration-300 ease-in-out ${
//             isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
//           }`}
//         >
//           <div className="flex flex-col space-y-2 px-4 py-3">
//            {!isAdminArea &&
//   navLinks.map((link) => (
//     <Link
//       key={link.name}
//       to={link.path}
//       className="block px-4 py-2 text-base font-medium text-gray-200 rounded-lg hover:bg-gray-800 hover:text-green-500 transition-all duration-300"
//     >
//       {link.name}
//     </Link>
//   ))}

//             {user ? (
//               <>
//                 <Link
//                   to={dashboardPath}
//                   className="flex items-center justify-center mt-2 px-4 py-2 border border-gray-600 text-gray-200 font-semibold rounded-lg hover:bg-gray-800 transition-all"
//                 >
//                   <LayoutDashboard className="w-5 h-5 mr-2" />
//                   Dashboard
//                 </Link>
//                 <button
//                   onClick={handleLogout}
//                   className="flex items-center justify-center px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-all"
//                 >
//                   <LogOut className="w-5 h-5 mr-2" />
//                   Logout
//                 </button>
//               </>
//             ) : (
//               <button
//                 onClick={() => {
//                   setIsOpen(false);
//                   onLoginClick();
//                 }}
//                 className="flex items-center justify-center mt-2 px-4 py-2 bg-green-500 text-white font-semibold rounded-lg shadow-md hover:bg-green-600 hover:shadow-lg transition-all duration-300"
//               >
//                 <User className="w-5 h-5 mr-2" />
//                 <span>Login</span>
//               </button>
//             )}
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  User,
  LogOut,
  LayoutDashboard,
  BookOpen,
  GraduationCap,
  ChevronRight,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Navbar = ({ onLoginClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const isAdmin = user?.role === "admin";
  const isAdminArea = location.pathname.startsWith("/admin");

  const dashboardPath = isAdmin ? "/admin" : "/dashboard";

  const navLinks = [
    { name: "Courses", path: "/courses" },
    { name: "Interview Prep", path: "/interview-preparation" },
    { name: "Resources", path: "/resources" },
    { name: "Blog", path: "/blog" },
    { name: "Contact Us", path: "/contact" },
  ];

  const closeMenu = () => setIsOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate("/");
  };

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 15);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    closeMenu();
  }, [location.pathname]);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const isActive = (path) =>
    location.pathname === path ||
    (path !== "/" && location.pathname.startsWith(path + "/"));

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          hasScrolled
            ? "bg-black/90 backdrop-blur-xl border-b border-white/10 shadow-xl shadow-black/20"
            : "bg-black border-b border-white/5"
        }`}
      >
        <div className="max-w-7xl mx-auto  ">

          <div className="h-[68px] lg:h-[76px] flex items-center justify-between">

            {/* LOGO */}
            <Link
              to="/"
              onClick={closeMenu}
              className="flex items-center gap-2.5 group shrink-0"
            >
              <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center group-hover:bg-green-500/20 transition-all">
                <GraduationCap className="w-6 h-6 text-green-400" />
              </div>

              <span className="text-2xl font-extrabold tracking-tight text-white">
                Study<span className="text-green-400">Nex</span>
              </span>
            </Link>

            {/* DESKTOP NAVIGATION */}
            {!isAdminArea && (
              <div className="hidden lg:flex items-center gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`relative px-3 xl:px-4 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                      isActive(link.path)
                        ? "text-green-400 bg-green-500/10"
                        : "text-gray-300 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {link.name}

                    {isActive(link.path) && (
                      <span className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-green-400" />
                    )}
                  </Link>
                ))}
              </div>
            )}

            {/* DESKTOP AUTH */}
            <div className="hidden lg:flex items-center gap-3">

              {user ? (
                <>
                  <Link
                    to={dashboardPath}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 text-gray-200 text-sm font-semibold hover:bg-white/10 hover:border-white/20 transition-all"
                  >
                    <LayoutDashboard size={17} />
                    Dashboard
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-semibold hover:bg-red-500 hover:text-white transition-all"
                  >
                    <LogOut size={17} />
                    Logout
                  </button>
                </>
              ) : (
                <button
                  onClick={onLoginClick}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-green-500 text-black text-sm font-bold hover:bg-green-400 hover:shadow-lg hover:shadow-green-500/20 transition-all duration-300"
                >
                  <User size={17} />
                  Login
                  <ChevronRight size={16} />
                </button>
              )}

            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white hover:bg-white/10 transition-all"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

          </div>
        </div>
      </nav>

      {/* MOBILE MENU BACKDROP */}
      <div
        onClick={closeMenu}
        className={`fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden transition-opacity duration-300 ${
          isOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
      />

      {/* MOBILE DRAWER */}
      <div
        className={`fixed top-[68px] right-0 bottom-0 z-40 w-[85%] max-w-sm bg-[#090d0b] border-l border-white/10 lg:hidden overflow-y-auto transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-5">

          {/* MOBILE HEADER */}
          <div className="flex items-center justify-between pb-5 border-b border-white/10">
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-widest">
                Welcome to
              </p>
              <h3 className="text-lg font-bold text-white mt-1">
                Study<span className="text-green-400">Nex</span>
              </h3>
            </div>

            <BookOpen className="text-green-400" size={25} />
          </div>

          {/* MOBILE LINKS */}
          {!isAdminArea && (
            <div className="py-5 space-y-2">
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-3">
                Explore
              </p>

              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={closeMenu}
                  className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-medium transition-all ${
                    isActive(link.path)
                      ? "bg-green-500/10 text-green-400 border border-green-500/20"
                      : "text-gray-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {link.name}
                  <ChevronRight size={17} className="opacity-60" />
                </Link>
              ))}
            </div>
          )}

          {/* MOBILE AUTH */}
          <div className="pt-5 border-t border-white/10 space-y-3">

            {user ? (
              <>
                <Link
                  to={dashboardPath}
                  onClick={closeMenu}
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-white/5 border border-white/10 text-white font-semibold text-sm hover:bg-white/10 transition-all"
                >
                  <LayoutDashboard size={18} />
                  Go to Dashboard
                </Link>

                <button
                  onClick={handleLogout}
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 font-semibold text-sm hover:bg-red-500 hover:text-white transition-all"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  closeMenu();
                  onLoginClick();
                }}
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-green-500 text-black font-bold text-sm hover:bg-green-400 transition-all"
              >
                <User size={18} />
                Login to StudyNex
                <ChevronRight size={17} />
              </button>
            )}

          </div>

          {/* FOOTER */}
          <div className="mt-10 pt-5 border-t border-white/5">
            <p className="text-xs text-gray-600 text-center">
              Learn. Practice. Grow.
            </p>
          </div>

        </div>
      </div>
    </>
  );
};

export default Navbar;
