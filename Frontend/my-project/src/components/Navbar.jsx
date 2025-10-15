// import { Link, useNavigate } from "react-router-dom";

// export default function Navbar() {
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     navigate("/login");
//   };

//   return (
//     <nav className="bg-[#0077B5] text-white py-4 shadow-lg font-inter">
//       <div className="max-w-7xl mx-auto flex justify-between items-center px-4">
//         <h1
//           className="text-2xl font-bold cursor-pointer hover:text-gray-200 transition-colors duration-200"
//           onClick={() => navigate("/dashboard")}
//         >
//           ResumeApp
//         </h1>
//         <div className="flex gap-6 items-center text-lg">
//           <Link
//             to="/dashboard"
//             className="hover:text-gray-200 transition-colors duration-200"
//           >
//             Dashboard
//           </Link>
//           <Link
//             to="/view-resumes"
//             className="hover:text-gray-200 transition-colors duration-200"
//           >
//             View Resumes
//           </Link>
//           <button
//             onClick={handleLogout}
//             className="bg-red-500 hover:bg-red-600 px-4 py-1 rounded-md transition-colors duration-200"
//           >
//             Logout
//           </button>
//         </div>
//       </div>
//     </nav>
//   );
// }



import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    alert("Logged out successfully!");
    window.location.href = "/login"; // ✅ Force reload so App.js sees token = null
  };

  return (
    <nav className="bg-[#0077B5] text-white py-4 shadow-lg font-inter">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4">
        <h1
          className="text-2xl font-bold cursor-pointer hover:text-gray-200 transition-colors duration-200"
          onClick={() => navigate("/dashboard")}
        >
          ResumeApp
        </h1>
        <div className="flex gap-6 items-center text-lg">
          <Link
            to="/dashboard"
            className="hover:text-gray-200 transition-colors duration-200"
          >
            Dashboard
          </Link>
          <Link
            to="/view-resumes"
            className="hover:text-gray-200 transition-colors duration-200"
          >
            View Resumes
          </Link>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 px-4 py-1 rounded-md transition-colors duration-200"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
