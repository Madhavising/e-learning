import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import LoginModal from "./components/LoginModal";
import ScrollToTop from "./components/ScrollToTop";
import StudyNex from "./components/help/StudyNex";

import Home from "./pages/Home";
import Courses from "./pages/Courses";
import Blog from "./pages/Blog";
import Resources from "./pages/Resources";
import Contact from "./pages/Contact";
import InterviewPrep from "./pages/InterviewPrep";
import AIInterviewPrep from "./pages/AIInterviewPrep";
import Login from "./pages/Login";
import Register from "./pages/Register";

import FirstAid from "./components/courses/FirstAid";
import DoorSupervisor from "./components/courses/DoorSupervisor";
import SecurityGuard from "./components/courses/SecurityGuard";

import CourseDetails from "./components/courses/CourseDetails";
import TopicPage from "./components/interviewPrep/TopicPage";
import AdminDashboard from "./pages/AdminDashboard";
import StudentDashboard from "./pages/StudentDashboard";

// Centers the login and register pages when opened as full pages
const AuthPage = ({ children }) => (
  <div className="flex justify-center px-4 py-16">
    <div className="w-full max-w-md">{children}</div>
  </div>
);

function App() {
  const [showAuth, setShowAuth] = useState(false);
const isAdminArea = location.pathname.startsWith("/admin");

  return (
    <AuthProvider>
      <div className="bg-black text-white min-h-screen font-['satoshi']">
        <Router>
          <Navbar onLoginClick={() => setShowAuth(true)} />
          <ScrollToTop />

          <div className="pt-16">
            <Routes>
              {/* Public pages */}
              <Route path="/" element={<Home />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/courses/first-aid" element={<FirstAid />} />
              <Route path="/courses/door-supervisor" element={<DoorSupervisor />} />
              <Route path="/courses/security-guard" element={<SecurityGuard />} />
              {/* <Route path="/courses/checkout" element={<CheckoutForm />} /> */}
              <Route path="/courses/courseDetails" element={<CourseDetails />} />
              <Route path="/interview-preparation" element={<InterviewPrep />} />
              <Route path="/interview-preparation/:topicId" element={<TopicPage />} />
              <Route path="/ai-interview-prep" element={<AIInterviewPrep />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/contact" element={<Contact />} />

              {/* Auth pages (also reachable without the modal) */}
              <Route path="/login" element={<AuthPage><Login /></AuthPage>} />
              <Route path="/register" element={<AuthPage><Register /></AuthPage>} />

              {/* Protected pages. Placeholders until Parts 2 and 3 */}
           <Route
  path="/dashboard"
  element={
    <ProtectedRoute role="student">
      <StudentDashboard />
    </ProtectedRoute>
  }
/>
<Route
  path="/admin"
  element={
    <ProtectedRoute role="admin">
      <AdminDashboard />
    </ProtectedRoute>
  }
/>
            </Routes>
          </div>

        {!isAdminArea && (  <StudyNex /> )}
          <LoginModal isOpen={showAuth} onClose={() => setShowAuth(false)} />
        {!isAdminArea && (  <Footer /> )}
        </Router>
      </div>
    </AuthProvider>
  );
}

export default App;