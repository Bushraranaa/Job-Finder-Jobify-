import { useState } from "react";
import { useNavigate } from "react-router-dom"; 
import { toast } from "react-toastify";

function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:3000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("Signup successful!");
        navigate("/login");
      } else {
        toast.error(data.message || "Signup failed");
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
        <h2 className="text-4xl font-medium text-gray-800 mb-6 font-lato">
           Welcome to <span className="text-blue-600">Jobify</span>
        </h2>
        <p className="text-gray-600 mb-10 text-sm">
          Create your account and start your journey — whether you’re finding your dream job or hiring top talent.
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 bg-white shadow-lg rounded-2xl p-8 border border-gray-100"
        >
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
            required
          />

          {/* Role Selection Buttons */}
          <div>
            <p className="text-gray-700 font-medium mb-2">Select Role</p>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() =>
                  setFormData({ ...formData, role: "job seeker" })
                }
                className={`flex-1 py-3 rounded-lg font-semibold border transition-all ${
                  formData.role === "job seeker"
                    ? "bg-blue-600 text-white border-blue-600 shadow-md"
                    : "bg-gray-50 text-gray-700 border-gray-300 hover:bg-gray-100"
                }`}
              >
                Job Seeker
              </button>

              <button
                type="button"
                onClick={() => setFormData({ ...formData, role: "recruiter" })}
                className={`flex-1 py-3 rounded-lg font-semibold border transition-all ${
                  formData.role === "recruiter"
                    ? "bg-blue-600 text-white border-blue-600 shadow-md"
                    : "bg-gray-50 text-gray-700 border-gray-300 hover:bg-gray-100"
                }`}
              >
                Recruiter
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold text-lg transition-all shadow-md"
          >
            Sign Up
          </button>

          <p className="text-sm text-gray-600 mt-4 text-center">
            Already have an account?{" "}
            <a href="/login" className="text-blue-600 hover:underline font-medium">
              Login!
            </a>
          </p>
        </form>
      </div>

      {/* Right side - Image */}
      <div className="w-1/2 flex justify-center items-center bg-white">
        <img
          src="/boy.jpg"
          alt="signup"
          className="h-[85%] w-[85%] object-cover rounded-2xl shadow-xl border border-gray-100"
        />
      </div>
    </div>
  );
}

export default Signup;
