// // import { useState } from "react";
// // import { useNavigate, Link } from "react-router-dom";
// // import { useDispatch } from "react-redux";
// // import axios from "axios";

// // import { loginSuccess } from "../features/userSlice";
// // import mintraLogo from "../assets/mintra.png";

// // function Login() {
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");

// //   const navigate = useNavigate();
// //   const dispatch = useDispatch();

// //   const handleLogin = async (e) => {
// //     e.preventDefault();

// //     try {
// //       const res = await axios.post("http://localhost:5000/api/auth/login", {
// //         email,
// //         password,
// //       });

// //       alert("Login Successfully ✅");
// //       localStorage.setItem("userInfo", JSON.stringify(res.data));
// //       localStorage.setItem("token", res.data.token);

// //       // ✅ Update Redux
// //       dispatch(loginSuccess(res.data));

// //       // ✅ Redirect to Home
// //       navigate("/");
// //     } catch (error) {
// //       alert(error.response?.data?.message || "Login Failed ❌");
// //     }
// //   };

// //   return (
// //     <div className="flex justify-center items-center min-h-screen bg-[#FCE4EC]">
// //       <div className="bg-white w-[400px] p-8 rounded-lg shadow-lg">
// //         {/* Logo */}
// //         <div className="flex justify-center mb-6">
// //           <img src={mintraLogo} alt="Myntra" className="h-14" />
// //         </div>

// //         <h2 className="text-2xl font-bold mb-6 text-center">
// //           Login to your account
// //         </h2>

// //         <form onSubmit={handleLogin} className="flex flex-col gap-4">
// //           <input
// //             type="email"
// //             placeholder="Email"
// //             className="border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:border-pink-500"
// //             value={email}
// //             onChange={(e) => setEmail(e.target.value)}
// //             required
// //           />

// //           <input
// //             type="password"
// //             placeholder="Password"
// //             className="border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:border-pink-500"
// //             value={password}
// //             onChange={(e) => setPassword(e.target.value)}
// //             required
// //           />

// //           <button
// //             type="submit"
// //             className="bg-pink-500 text-white py-3 rounded-md font-semibold hover:bg-pink-600 transition duration-200"
// //           >
// //             LOGIN
// //           </button>
// //         </form>

// //         <p className="text-sm text-center mt-6">
// //           New user?{" "}
// //           <Link to="/register" className="text-pink-500 font-semibold">
// //             Create Account
// //           </Link>
// //         </p>
// //       </div>
// //     </div>
// //   );
// // }

// // export default Login;


// import { useState } from "react";
// import { useNavigate, Link, useLocation } from "react-router-dom";
// import { useDispatch } from "react-redux";
// import axios from "axios";

// import { loginSuccess } from "../features/userSlice";
// import mintraLogo from "../assets/mintra.png";

// function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const navigate = useNavigate();
//   const location = useLocation();   // ✅ Added
//   const dispatch = useDispatch();

//   // ✅ Get redirect query
//   const redirect =
//     new URLSearchParams(location.search).get("redirect") || "";

//   const handleLogin = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await axios.post("http://localhost:5000/api/auth/login", {
//         email,
//         password,
//       });

//       alert("Login Successfully ✅");

//       localStorage.setItem("userInfo", JSON.stringify(res.data));
//       localStorage.setItem("token", res.data.token);

//       dispatch(loginSuccess(res.data));

//       // ✅ Redirect logic fixed
//       if (redirect) {
//         navigate(`/${redirect}`);
//       } else {
//         navigate("/");
//       }

//     } catch (error) {
//       alert(error.response?.data?.message || "Login Failed ❌");
//     }
//   };

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-[#FCE4EC]">
//       <div className="bg-white w-[400px] p-8 rounded-lg shadow-lg">

//         <div className="flex justify-center mb-6">
//           <img src={mintraLogo} alt="Myntra" className="h-14" />
//         </div>

//         <h2 className="text-2xl font-bold mb-6 text-center">
//           Login to your account
//         </h2>

//         <form onSubmit={handleLogin} className="flex flex-col gap-4">
//           <input
//             type="email"
//             placeholder="Email"
//             className="border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:border-pink-500"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//           />

//           <input
//             type="password"
//             placeholder="Password"
//             className="border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:border-pink-500"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//           />

//           <button
//             type="submit"
//             className="bg-pink-500 text-white py-3 rounded-md font-semibold hover:bg-pink-600 transition duration-200"
//           >
//             LOGIN
//           </button>
//         </form>

//         <p className="text-sm text-center mt-6">
//           New user?{" "}
//           <Link to="/register" className="text-pink-500 font-semibold">
//             Create Account
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// }

// export default Login;

import { useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import axios from "axios";

import { loginSuccess } from "../features/userSlice";
import mintraLogo from "../assets/mintra.png";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  // redirect query (example: /login?redirect=cart)
  const redirect =
    new URLSearchParams(location.search).get("redirect") || "";

  const handleLogin = async (e) => {
    e.preventDefault();

    try {

      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        }
      );

      alert("Login Successfully ✅");

      // save user
      localStorage.setItem("userInfo", JSON.stringify(res.data));
      localStorage.setItem("token", res.data.token);

      // redux update
      dispatch(loginSuccess(res.data));

      // ✅ ROLE BASED REDIRECT
      if (res.data.role === "admin") {
        navigate("/admin/dashboard");
      } 
      else if (redirect) {
        navigate(`/${redirect}`);
      } 
      else {
        navigate("/");
      }

    } catch (error) {
      alert(error.response?.data?.message || "Login Failed ❌");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#FCE4EC]">

      <div className="bg-white w-[400px] p-8 rounded-lg shadow-lg">

        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img src={mintraLogo} alt="Myntra" className="h-14" />
        </div>

        <h2 className="text-2xl font-bold mb-6 text-center">
          Login to your account
        </h2>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">

          <input
            type="email"
            placeholder="Email"
            className="border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:border-pink-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:border-pink-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="bg-pink-500 text-white py-3 rounded-md font-semibold hover:bg-pink-600 transition duration-200"
          >
            LOGIN
          </button>

        </form>

        <p className="text-sm text-center mt-6">
          New user?{" "}
          <Link to="/register" className="text-pink-500 font-semibold">
            Create Account
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Login;