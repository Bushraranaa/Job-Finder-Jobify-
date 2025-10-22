import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Footer from "./Footer";
import { toast } from "react-toastify";

function PostJob() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    contract_question: "",
  });

  const handleLogout = () => {
    localStorage.removeItem("email");
    localStorage.removeItem("password");
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Only recruiters can post jobs!");
      return;
    }

    try {
      const res = await fetch("http://localhost:3000/post_job", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
         toast.success("Job posted successfully!");
        // alert(" Job posted successfully!");
         navigate("/my_jobs");
        setFormData({
          title: "",
          description: "",
          location: "",
          contract_question: "",
        });
        // navigate("/my_jobs"); // Redirect to Job Listing page
      } else {
        alert(data.message || "Failed to post job!");
      }
    } catch (err) {
      console.error(err);
      alert("Server error. Please try again later!");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* HEADER */}
      <header className="bg-white/70 backdrop-blur-md shadow-md sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <img
              src="/job-search_2188782.png"
              alt="Logo"
              className="h-10 w-10 object-contain"
            />
            <h1 className="text-2xl font-bold text-blue-600 tracking-wide">
              Jobify
            </h1>
          </div>

          <nav className="flex items-center space-x-8">
            <Link
              to="/recruiter-dashboard"
              className="text-gray-700 font-medium hover:text-blue-600 transition-colors"
            >
              Home
            </Link>
            <Link
              to="/my_jobs"
              className="text-gray-700 font-medium hover:text-blue-600 transition-colors"
            >
              Job Listings
            </Link>
            <Link
              to="/applications"
              className="text-gray-700 font-medium hover:text-blue-600 transition-colors"
            >
              Applications
            </Link>
          </nav>

          <button
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-full shadow-md transition-all"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </header>

      {/* FORM SECTION */}
      <main className="flex-grow flex items-center justify-center px-4 py-12">
        <div className="bg-white/80 backdrop-blur-md shadow-lg rounded-2xl p-10 w-full max-w-2xl border border-blue-100">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            ✨ Begin Publishing Your Job
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-gray-700 mb-2 font-medium">
                Job Title
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. Frontend Developer"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2 font-medium">
                Job Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Write job responsibilities, required skills, etc."
                rows="4"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
                required
              ></textarea>
            </div>

            <div>
              <label className="block text-gray-700 mb-2 font-medium">
                Location
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g. Karachi"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2 font-medium">
                Contract Question
              </label>
              <input
                type="text"
                name="contract_question"
                value={formData.contract_question}
                onChange={handleChange}
                placeholder="e.g. Are you willing to sign a 1-year contract?"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-blue-700 text-white py-3 rounded-full font-semibold text-lg shadow-lg hover:scale-105 transform transition-transform duration-200"
            >
              🚀 Post Job
            </button>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default PostJob;
