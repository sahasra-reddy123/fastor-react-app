import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Otp() {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (otp === "123456") {
      localStorage.setItem("isAuthenticated", "true");
      navigate("/list");
    } else {
      alert("Invalid OTP. Try 123456");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 via-indigo-500 to-pink-500">
      <div className="backdrop-blur-lg bg-white/20 p-10 rounded-3xl shadow-2xl w-96 border border-white/30">
        <div className="flex flex-col items-center mb-6">
          <img src="/fastor-logo.png" alt="Fastor" className="w-16 mb-3" />
          <h1 className="text-2xl font-semibold text-white tracking-wide">Enter OTP</h1>
          <p className="text-white/80 text-sm mt-1">We’ve sent an OTP to your mobile</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text"
            maxLength={6}
            placeholder="Enter 6-digit OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-white/80 text-gray-800 placeholder-gray-400 focus:ring-4 focus:ring-indigo-400 outline-none tracking-widest text-center text-lg font-semibold"
          />
          <button
            type="submit"
            className="w-full py-3 bg-white text-indigo-600 font-semibold rounded-xl hover:bg-indigo-100 transition duration-300"
          >
            Verify OTP ✅
          </button>
        </form>
      </div>
    </div>
  );
}
