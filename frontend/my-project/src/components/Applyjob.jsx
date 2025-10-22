import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Footer from "./Footer";

function Applyjob() {
  const { job_id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    gender: "",
    contract_answer: "",
  });

  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);

  // handle logout
  const handleLogout = () => {
    localStorage.removeItem("email");
    localStorage.removeItem("password");
    localStorage.removeItem("token");
    navigate("/login");
  };

  // handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // handle file upload
  const handleFileChange = (e) => {
    setResume(e.target.files[0]);
  };

  // handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!resume) {
      alert("Please upload your resume (PDF file)");
      return;
    }

    setLoading(true);

    const formDataToSend = new FormData();
    formDataToSend.append("full_name", formData.full_name);
    formDataToSend.append("email", formData.email);
    formDataToSend.append("phone", formData.phone);
    formDataToSend.append("gender", formData.gender);
    formDataToSend.append("contract_answer", formData.contract_answer);
    formDataToSend.append("resume", resume);

    try {
      const res = await fetch(`http://localhost:3000/apply_job/${job_id}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formDataToSend,
      });

      const data = await res.json();

      if (res.ok) {
        alert(" Application submitted successfully!");
        navigate("/my-applications");
      } else {
        alert(data.message || "Failed to apply");
      }
    } catch (err) {
      console.error(err);
      alert("Server error while submitting application");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex flex-col">
      {/* HEADER */}
      <header className="bg-white/80 shadow-md sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <img
              src="/job-search_2188782.png"
              alt="Logo"
              className="h-10 w-10"
            />
            <h1 className="text-2xl font-bold text-blue-600">Jobify</h1>
          </div>

          <nav className="flex items-center space-x-8">
            <Link
              to="/jobseeker-dashboard"
              className="text-gray-700 font-medium hover:text-blue-600 transition"
            >
              Home
            </Link>
            <Link
              to="/my-applications"
              className="text-gray-700 font-medium hover:text-blue-600 transition"
            >
              My Applications
            </Link>
          </nav>

          <button
            onClick={handleLogout}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-full shadow-md transition"
          >
            Logout
          </button>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-grow flex justify-center items-center py-10 px-5">
        <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-2xl">
          <h2 className="text-3xl font-semibold text-gray-800 text-center mb-6">
            Apply for Job
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-gray-700 mb-2">Full Name</label>
              <input
                type="text"
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Phone</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Gender</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              >
                <option value="">Select Gender</option>
                <option value="female">Female</option>
                <option value="male">Male</option>
                
              </select>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Upload Resume (PDF)</label>
              <input
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">
                Contract Answer
              </label>
              <input
                type="text"
                name="contract_answer"
                value={formData.contract_answer}
                onChange={handleChange}
                placeholder="e.g. Yes, I agree to sign a 1-year contract"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold text-lg hover:bg-blue-700 transition duration-200"
            >
              {loading ? "Submitting..." : "Submit Application"}
            </button>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Applyjob;
