


// import { useState } from "react";
// import { Link } from "react-router-dom";
// import { loginUser } from "../api/auth";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await loginUser({ email, password });
//       console.log("JWT Token:", res.data.access_token);

//       // ✅ Save token
//       localStorage.setItem("token", res.data.access_token);

//       // ✅ Show success message
//       alert("Login successful!");

//       // ✅ Redirect to Dashboard (force reload so App.js sees token)
//       window.location.href = "/dashboard";
//     } catch (err) {
//       console.error("Login Error:", err.response?.data || err.message);
//       alert(err.response?.data?.message || "Login failed!");
//     }
//   };

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gray-100">
//       <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg">
//         <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
//           Login
//         </h2>
//         <form onSubmit={handleLogin} className="space-y-4">
//           <input
//             type="email"
//             placeholder="Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//             required
//           />
//           <input
//             type="password"
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//             required
//           />
//           <button
//             type="submit"
//             className="w-full bg-blue-500 text-white py-2 rounded-lg font-semibold hover:bg-blue-600 transition"
//           >
//             Login
//           </button>
//         </form>
//         <p className="mt-4 text-center text-gray-600">
//           Don't have an account?{" "}
//           <Link
//             to="/register"
//             className="text-blue-500 font-semibold hover:underline"
//           >
//             Register
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// }

import { useState } from "react";
import { Link } from "react-router-dom";
import { loginUser } from "../api/auth";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const maxRetries = 3;
      let lastError = null;

      for (let attempt = 0; attempt < maxRetries; attempt++) {
        try {
          const res = await loginUser({ email, password });
          console.log("JWT Token:", res.data.access_token);
          localStorage.setItem("token", res.data.access_token);

          toast.success("Login successful! Redirecting...", {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            pauseOnHover: true,
            draggable: true,
          });

          setTimeout(() => {
            window.location.href = "/dashboard";
          }, 3000);

          return;
        } catch (err) {
          lastError = err;
          if (attempt < maxRetries - 1) {
            const delay = Math.pow(2, attempt) * 1000;
            await new Promise((resolve) => setTimeout(resolve, delay));
          }
        }
      }

      console.error("Login Error:", lastError.response?.data || lastError.message);
      toast.error(lastError.response?.data?.message || "Login failed!", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        pauseOnHover: true,
        draggable: true,
      });
    } catch (err) {
      console.error("Critical Login Setup Error:", err.message);
      toast.error("A critical error occurred during login setup.", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        pauseOnHover: true,
        draggable: true,
      });
    }
  };

  return (
    <div className="flex min-h-screen bg-[#1A1A1A] text-white">
      {/* Left Panel: Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12">
        <div className="max-w-sm w-full space-y-8">
          <div className="text-left">
            <h2 className="text-4xl font-extrabold mb-2 text-white">Login</h2>
            <p className="text-gray-400 text-sm">Enter your account details</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <input
              type="email"
              placeholder="Username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-[#2D2D2D] text-white border-b border-gray-600 focus:outline-none focus:border-[#9966FF] rounded-lg placeholder-gray-400 text-sm transition duration-300"
              required
            />
            <div className="space-y-2">
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-[#2D2D2D] text-white border-b border-gray-600 focus:outline-none focus:border-[#9966FF] rounded-lg placeholder-gray-400 text-sm transition duration-300"
                required
              />
              <div className="text-right">
                <a
                  href="#"
                  className="text-xs text-gray-400 hover:text-[#9966FF] transition duration-150"
                >
                  Forgot Password?
                </a>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#9966FF] text-white py-3 rounded-xl font-bold hover:bg-[#8040FF] transition duration-300 shadow-lg shadow-purple-500/30 mt-6"
            >
              Login
            </button>
          </form>

          <div className="pt-8 flex justify-between items-center text-sm">
            <p className="text-gray-400">Don't have an account?</p>
            <Link
              to="/register"
              className="bg-white text-gray-800 px-6 py-2 rounded-lg font-semibold hover:bg-gray-200 transition duration-300 shadow-md"
            >
              Sign up
            </Link>
          </div>
        </div>
      </div>

      {/* Right Panel: Welcome Message */}
      <div className="hidden lg:flex w-1/2 bg-[#6A0DAD] items-center justify-center p-12 text-center relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 10% 20%, rgba(220, 208, 255, 0.5) 0%, rgba(255, 209, 209, 0) 90%)",
          }}
        ></div>
        <div className="z-10 max-w-lg">
          <h1 className="text-6xl font-extrabold text-white leading-tight mb-4 tracking-wider">
            Welcome to Resume Builder
          </h1>
          <p className="text-purple-200 text-lg">Login to access your account</p>
          <div className="mt-16 text-white/50 text-9xl">🧑‍🎓</div>
        </div>
      </div>

      {/* Toast Container */}
      <ToastContainer />
    </div>
  );
}
