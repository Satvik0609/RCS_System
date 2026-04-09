import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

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

        <div className="space-y-4">

          <input
            type="email"
            placeholder="name@company.com"
            className="w-full h-12 px-4 border rounded-lg"
          />

          <input
            type="password"
            placeholder="••••••••"
            className="w-full h-12 px-4 border rounded-lg"
          />

          <div className="text-right text-sm text-indigo-600 cursor-pointer"
            onClick={() => navigate("/reset")}
          >
            Forgot password?
          </div>

          <button
            onClick={() => navigate("/analytics")}
            className="w-full h-12 bg-indigo-600 text-white rounded-lg"
          >
            Sign In
          </button>

        </div>
      </div>
    </div>
  );
}