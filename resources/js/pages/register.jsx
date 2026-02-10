import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => setShowForm(true), []);

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://127.0.0.1:8000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ username, email, password, password_confirmation: passwordConfirm }),
      });
      const data = await res.json();

      if (!res.ok) {
        alert(
          data?.message || Object.values(data?.errors || {}).flat().join("\n") || "Register gagal"
        );
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      alert("Register berhasil 🚀");
      navigate("/dashboard/profile");
    } catch (err) {
      console.error(err);
      alert("Server error, coba lagi");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div
        className={`w-full max-w-md bg-white p-10 rounded-2xl shadow-lg transition-all duration-700 transform ${
          showForm ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <h1 className="text-2xl font-bold text-gray-800 text-center">Sign Up</h1>
        <p className="text-sm text-gray-500 text-center mt-2">Create your account</p>

        <form onSubmit={handleRegister} className="mt-8 space-y-5">
          <div>
            <label className="text-sm font-medium text-gray-600">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-2 w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-primary focus:outline-none transition"
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-primary focus:outline-none transition"
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-primary focus:outline-none transition"
                required
              />
              <span
                className="absolute right-3 top-3 cursor-pointer text-gray-400 select-none"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "🙈" : "👁️"}
              </span>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">Confirm Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={passwordConfirm}
                onChange={(e) => setPasswordConfirm(e.target.value)}
                className="mt-2 w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-primary focus:outline-none transition"
                required
              />
              <span
                className="absolute right-3 top-3 cursor-pointer text-gray-400 select-none"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "🙈" : "👁️"}
              </span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-primary text-white font-medium hover:opacity-90 transform hover:scale-105 transition-all duration-300"
          >
            Sign Up
          </button>
        </form>

        <p className="text-sm text-center mt-6">
          Already have an account?{" "}
          <span
            className="text-primary cursor-pointer hover:underline"
            onClick={() => navigate("/login")}
          >
            Sign in
          </span>
        </p>
      </div>
    </div>
  );
}
