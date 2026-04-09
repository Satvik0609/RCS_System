import { useNavigate } from "react-router-dom";

export default function ResetPassword() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f6f6f8]">

      <div className="w-full max-w-md bg-white rounded-xl shadow p-8">

        <h2 className="text-xl font-bold text-center mb-2">
          Reset Password
        </h2>

        <p className="text-gray-500 text-center text-sm mb-6">
          Create a new password
        </p>

        <div className="space-y-4">

          <input
            type="password"
            placeholder="New Password"
            className="w-full h-12 px-4 border rounded-lg"
          />

          <input
            type="password"
            placeholder="Confirm Password"
            className="w-full h-12 px-4 border rounded-lg"
          />

          <button
            onClick={() => navigate("/")}
            className="w-full h-12 bg-indigo-600 text-white rounded-lg"
          >
            Reset Password
          </button>

          <div
            onClick={() => navigate("/")}
            className="text-center text-sm text-gray-500 cursor-pointer"
          >
            Back to Login
          </div>

        </div>
      </div>
    </div>
  );
}