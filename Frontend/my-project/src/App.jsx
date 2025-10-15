// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// import Register from "./components/Register";
// import Login from "./components/Login";
// import Dashboard from "./components/Dashboard";
// import ViewResumes from "./components/ViewResumes";
// import Navbar from "./components/Navbar";

// export default function App() {
//   const isAuthenticated = !!localStorage.getItem("token");

//   return (
//     <Router>
//       {isAuthenticated && <Navbar />}
//       <div className="min-h-screen bg-gray-100">
//         <Routes>
//           {/* Public Routes */}
//           <Route path="/login" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Login />} />
//           <Route path="/register" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Register />} />

//           {/* Protected Routes */}
//           <Route path="/dashboard" element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} />
//           <Route path="/view-resumes" element={isAuthenticated ? <ViewResumes /> : <Navigate to="/login" />} />

//           {/* Default Route */}
//           <Route path="/" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Navigate to="/login" />} />

//           {/* Fallback */}
//           <Route path="*" element={<div className="text-center text-gray-700 mt-10">Page Not Found</div>} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Register from "./components/Register";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import ViewResumes from "./components/ViewResumes";
import Navbar from "./components/Navbar";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem("token"));

  // Listen for login/logout token changes
  useEffect(() => {
    const handleStorageChange = () => {
      setIsAuthenticated(!!localStorage.getItem("token"));
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  return (
    <Router>
      {isAuthenticated && <Navbar />}
      <div className="min-h-screen bg-gray-100">
        <Routes>
          {/* Public Routes */}
          <Route
            path="/login"
            element={isAuthenticated ? <Navigate to="/dashboard" /> : <Login />}
          />
          <Route
            path="/register"
            element={isAuthenticated ? <Navigate to="/dashboard" /> : <Register />}
          />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />}
          />
          <Route
            path="/view-resumes"
            element={isAuthenticated ? <ViewResumes /> : <Navigate to="/login" />}
          />

          {/* Default Route */}
          <Route
            path="/"
            element={isAuthenticated ? <Navigate to="/dashboard" /> : <Navigate to="/login" />}
          />

          {/* Fallback */}
          <Route
            path="*"
            element={<div className="text-center text-gray-700 mt-10">Page Not Found</div>}
          />
        </Routes>
      </div>
    </Router>
  );
}
