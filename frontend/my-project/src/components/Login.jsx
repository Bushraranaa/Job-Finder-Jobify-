import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        // Save token in localStorage
        localStorage.setItem("token", data.token);
        toast.success("Login successful!");

        // Navigate by role
        if (data.user.role === "recruiter") {
          navigate("/recruiter-dashboard");
        } else if (data.user.role === "job seeker") {
          navigate("/jobseeker-dashboard");
        } else {
          navigate("/");
        }
      } else {
        toast.error(data.message || "Invalid email or password");
      }
    } catch (err) {
      console.error(err);
      toast.error("Server error");
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-r from-blue-50 via-white to-blue-100">
      {/* Left side - Form */}
      <div className="flex flex-col justify-center w-1/2 px-16">
        <h2 className="text-4xl font-bold text-gray-800 mb-6 font-lato">
         Welcome Back
        </h2>
      

        <form
          onSubmit={handleSubmit}
          className="space-y-6 bg-white shadow-lg rounded-2xl p-8 border border-gray-100"
        >
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold text-lg transition-all shadow-md"
          >
            Login
          </button>

          <p className="text-sm text-gray-600 mt-4 text-center">
            Don’t have an account?{" "}
            <a href="/" className="text-blue-600 hover:underline font-medium">
              Signup!
            </a>
          </p>
        </form>
      </div>

      {/* Right side - Image */}
      <div className="w-1/2 flex justify-center items-center bg-white">
        <img
          src="/boy.jpg"
          alt="Login illustration"
          className="h-[85%] w-[85%] object-cover rounded-2xl shadow-xl border border-gray-100"
        />
      </div>
    </div>
  );
}

export default Login;
