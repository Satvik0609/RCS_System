import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import api from "../services/api";

export default function ResetPassword() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const tokenFromUrl = searchParams.get('token');

  const [step, setStep] = useState(tokenFromUrl ? 2 : 1);
  const [email, setEmail] = useState("");
  const [token, setToken] = useState(tokenFromUrl || "");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRequestReset = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    if (!email) {
      setError("Please enter your email"); return;
    }
    try {
      setLoading(true);
      const res = await api.post('/auth/request-reset', { email });
      if (res.data.success) {
        // Since we are mocking email sending, the token is returned in response for demo purposes
        setToken(res.data.resetToken);
        setStep(2);
        setMessage("Reset token generated. Usually this would be sent via email. Token automatically filled for demo.");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to request reset");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!token || !newPassword || !confirmPassword) {
      setError("Please fill all fields"); return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match"); return;
    }

    try {
      setLoading(true);
      const res = await api.post('/auth/reset-password', { token, newPassword });
      if (res.data.success) {
        setMessage("Password reset successful. You can log in now.");
        setTimeout(() => navigate('/'), 2000);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to reset password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f6f6f8]">

      <div className="w-full max-w-md bg-white rounded-xl shadow p-8">

        <h2 className="text-xl font-bold text-center mb-2">
          Reset Password
        </h2>

        <p className="text-gray-500 text-center text-sm mb-6">
          {step === 1 ? 'Enter email to receive reset token' : 'Create a new password'}
        </p>

        {error && <div className="text-red-500 text-sm mb-4 text-center">{error}</div>}
        {message && <div className="text-green-500 text-sm mb-4 text-center">{message}</div>}

        {step === 1 ? (
          <form onSubmit={handleRequestReset} className="space-y-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              className="w-full h-12 px-4 border rounded-lg"
            />
            <button
              type="submit"
              disabled={loading}
              className={`w-full h-12 text-white rounded-lg ${loading ? 'bg-indigo-400' : 'bg-indigo-600'}`}
            >
              {loading ? 'Processing...' : 'Request Token'}
            </button>
            <div
              onClick={() => navigate("/")}
              className="text-center text-sm text-gray-500 cursor-pointer"
            >
              Back to Login
            </div>
          </form>
        ) : (
          <form onSubmit={handleResetPassword} className="space-y-4">
            <input
              type="text"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="Reset Token"
              className="w-full h-12 px-4 border rounded-lg bg-gray-100"
              readOnly={!!tokenFromUrl}
            />

            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="New Password"
              className="w-full h-12 px-4 border rounded-lg"
            />

            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm Password"
              className="w-full h-12 px-4 border rounded-lg"
            />

            <button
              type="submit"
              disabled={loading}
              className={`w-full h-12 text-white rounded-lg ${loading ? 'bg-indigo-400' : 'bg-indigo-600'}`}
            >
              {loading ? 'Processing...' : 'Reset Password'}
            </button>

            <div
              onClick={() => navigate("/")}
              className="text-center text-sm text-gray-500 cursor-pointer"
            >
              Back to Login
            </div>
          </form>
        )}
      </div>
    </div>
  );
}