import { useState, useContext } from "react";
import google_icon from "../assets/google_logo.png";
import { useNavigate } from "react-router-dom";
import api from "../auth/axios";
import { AuthContext } from "../auth/authProvider";
import { Mail, Lock, ArrowRight } from "lucide-react";
import { ACCESS_TOKEN, REFRESH_TOKEN } from "../auth/token";

function AuthForm({ route, method }) {
  const navigate = useNavigate();
  const { setIsAuthorized } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmedPass, setConfirmedPass] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const res = await api.post(route, { email, password });

      if (method === "Login") {
        localStorage.setItem(ACCESS_TOKEN, res.data.access);
        localStorage.setItem(REFRESH_TOKEN, res.data.refresh);
        setIsAuthorized(true);
        navigate("/companyform");
      } else {
        setSuccess("Registration Successful! Please login.");
        setTimeout(() => navigate("/login"), 2000);
      }
    } catch (error) {
      if (error.response?.status === 401) setError("Invalid credentials");
      else if (error.response?.status === 400)
        setError("Email already exists");
      else setError("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    window.location.href =
      "https://ragbot.yogeswar.dev/accounts/google/login/";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      
      
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl">

       
        <div className="text-center mb-6">
          <h1 className="text-3xl text-white font-bold">
            {method === "Register" ? "Create Account" : "Welcome Back"}
          </h1>
          <p className="text-gray-400 text-sm mt-2">
            {method === "Register"
              ? "Start using AI-powered company knowledge"
              : "Login to continue your AI workspace"}
          </p>
        </div>

        
        {error && (
          <div className="bg-red-500/10 text-red-400 text-sm p-2 rounded mb-4 text-center">
            {error}
          </div>
        )}

        
        {success && (
          <div className="bg-green-500/10 text-green-400 text-sm p-2 rounded mb-4 text-center">
            {success}
          </div>
        )}

        
        <form onSubmit={handleSubmit} className="space-y-4">

          
          <div className="relative">
            <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
            <input
              type="email"
              placeholder="Email"
              className="w-full pl-10 text-white p-3 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:border-green-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

         
          <div className="relative">
            <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
            <input
              type="password"
              placeholder="Password"
              className="w-full pl-10 text-white p-3 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:border-green-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Confirm Password */}
          {method === "Register" && (
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                type="password"
                placeholder="Confirm Password"
                className="w-full text-white pl-10 p-3 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:border-green-500"
                value={confirmedPass}
                onChange={(e) => setConfirmedPass(e.target.value)}
                required
              />
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-500 hover:bg-green-400 text-black font-semibold p-3 rounded-lg flex justify-center items-center gap-2 transition"
          >
            {loading ? "Loading..." : method === "Register" ? "Register" : "Login"}
            {!loading && <ArrowRight size={18} />}
          </button>

          {/* Divider */}
          <div className="text-center text-gray-500 text-sm">or</div>

          {/* Google Login */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            className="w-full text-white flex items-center justify-center gap-3 border border-slate-700 rounded-lg p-3 hover:bg-slate-800 transition"
          >
            <img src={google_icon} className="w-5 " />
            Continue with Google
          </button>
        </form>

        {/* Footer */}
        <div className="text-center text-sm text-gray-400 mt-6">
          {method === "Login" ? (
            <>
              Don’t have an account?{" "}
              <span
                onClick={() => navigate("/register")}
                className="text-green-400 cursor-pointer hover:underline"
              >
                Register
              </span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span
                onClick={() => navigate("/login")}
                className="text-green-400 cursor-pointer hover:underline"
              >
                Login
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default AuthForm;