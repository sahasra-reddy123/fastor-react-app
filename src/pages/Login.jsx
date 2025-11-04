import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [mobile, setMobile] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mobile.length === 10) {
      localStorage.setItem("mobile", mobile);
      navigate("/otp");
    } else {
      alert("Enter a valid 10-digit mobile number");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <div className="backdrop-blur-lg bg-white/20 p-10 rounded-3xl shadow-2xl w-96 border border-white/30">
        <div className="flex flex-col items-center mb-6">
          <img src="/fastor-logo.png" alt="Fastor" className="w-20 mb-3" />
          <h1 className="text-3xl font-bold text-white tracking-wide">Welcome to Fastor</h1>
          <p className="text-white/80 text-sm mt-2">Login to discover amazing restaurants</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="tel"
            placeholder="Enter Mobile Number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-white/80 text-gray-800 placeholder-gray-400 focus:ring-4 focus:ring-pink-400 outline-none"
          />
          <button
            type="submit"
            className="w-full py-3 bg-white text-indigo-600 font-semibold rounded-xl hover:bg-pink-100 transition duration-300"
          >
            Continue →
          </button>
        </form>
      </div>
    </div>
  );
}
