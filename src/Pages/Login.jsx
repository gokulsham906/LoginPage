import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import newbg from "../assets/newbg.jpg";
import newlogo from "../assets/netlogo.png";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!email.trim() || !password.trim()) {
      setError("Please enter both email and password");
      return;
    }

    setLoading(true);
    setError(""); // Clear previous errors

    try {
      const res = await axios.post("http://localhost:5000/login", {
        email: email.trim(),
        password: password.trim(),
      });

      if (res.status === 200) {
        navigate("/dashboard");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative h-screen w-full">
      {/* Background Image */}
      <img src={newbg} alt="Netflix Background" className="absolute w-full h-full object-cover" />
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Logo */}
      <div className="absolute top-6 left-6 z-10">
        <img src={newlogo} alt="Netflix Logo" className="w-36" />
      </div>

      {/* Login Form */}
      <div className="relative z-20 flex justify-center items-center h-full px-4">
        <div className="bg-black/70 backdrop-blur-md p-10 rounded w-full max-w-md mt-10">
          <h1 className="text-white text-3xl font-bold mb-6">Sign In</h1>

          {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

          <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
            <input
              type="email"
              placeholder="Email"
              className="p-3 bg-gray-800 text-white rounded outline-none focus:ring-2 focus:ring-red-600"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder="Password"
              className="p-3 bg-gray-800 text-white rounded outline-none focus:ring-2 focus:ring-red-600"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="submit"
              disabled={loading}
              className={`bg-red-600 hover:bg-red-700 text-white py-3 rounded font-semibold ${
                loading ? "opacity-70 cursor-not-allowed" : ""
              }`}
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>

            <div className="flex justify-between text-gray-400 text-sm mt-2">
              <label className="flex items-center space-x-1">
                <input type="checkbox" className="accent-red-600" />
                <span>Remember me</span>
              </label>
              <a href="#" className="hover:underline">
                Need help?
              </a>
            </div>
          </form>

          <p className="text-gray-400 mt-6 text-sm">
            New to Netflix?{" "}
            <span className="text-white hover:underline cursor-pointer">Sign up now.</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
