import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    
    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    try {
      setLoading(true);
      const res = await api.post('/auth/login', { email, password });
      
      if (res.data.success) {
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('user', JSON.stringify(res.data.user));
        navigate("/campaign/details"); // redirect to main app
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f6f6f8] relative">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-indigo-100 mx-auto rounded-xl flex items-center justify-center mb-4">
            📧
          </div>

          <h2 className="text-2xl font-bold">Welcome back</h2>
          <p className="text-gray-500 text-sm">
            Sign in to your enterprise account
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">

          {error && <div className="text-red-500 text-sm mb-2">{error}</div>}

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="w-full h-12 px-4 border rounded-lg"
          />

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full h-12 px-4 border rounded-lg"
          />

          <div className="text-right text-sm text-indigo-600 cursor-pointer"
            onClick={() => navigate("/reset")}
          >
            Forgot password?
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full h-12 text-white rounded-lg ${loading ? 'bg-indigo-400' : 'bg-indigo-600'}`}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>

        </form>
      </div>
    </div>
  );
}