import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Link } from "react-router-dom";

import mintraLogo from "../assets/mintra.png";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/register",
        { name, email, password }
      );

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data));

      setMessage("Account Created Successfully 🎉");

      setTimeout(() => {
        navigate("/");
      }, 1500);

    } catch (error) {
      setMessage(error.response?.data?.message);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#FCE4EC]">
      <div className="bg-white w-[400px] p-8 rounded-lg shadow-lg">

        <div className="flex justify-center mb-6">
          <img src={mintraLogo} alt="Myntra" className="h-14" />
        </div>

        <h2 className="text-2xl font-bold mb-6 text-center">
          Create Account
        </h2>

        {message && (
          <div className="bg-green-100 text-green-700 p-3 rounded-md text-center mb-4">
            {message}
          </div>
        )}

        <form onSubmit={handleRegister} className="flex flex-col gap-4">

          <input
            type="text"
            placeholder="Full Name"
            className="border px-4 py-3 rounded-md focus:outline-none focus:border-pink-500"
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email"
            className="border px-4 py-3 rounded-md focus:outline-none focus:border-pink-500"
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="border px-4 py-3 rounded-md focus:outline-none focus:border-pink-500"
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="bg-pink-500 text-white py-3 rounded-md font-semibold hover:bg-pink-600 transition"
          >
            CREATE ACCOUNT
          </button>

        </form>
      </div>
    </div>
  );
}

export default Register;
