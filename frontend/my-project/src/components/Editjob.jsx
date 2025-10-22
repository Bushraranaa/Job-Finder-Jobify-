import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";

function EditJob() {
  const { job_id } = useParams(); // Get the job ID from URL
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    contract_question: "",
  });

  const [loading, setLoading] = useState(true);

  //  Fetch the existing job details
  const fetchJob = async () => {
    try {
      const res = await fetch("http://localhost:3000/my_jobs", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();

      if (res.ok) {
        const job = data.find((j) => j.job_id === parseInt(job_id));
        if (job) {
          setFormData({
            title: job.title,
            description: job.description,
            location: job.location,
            contract_question: job.contract_question,
          });
        } else {
          alert("Job not found");
          navigate("/my_jobs");
        }
      } else {
        alert(data.message || "Failed to fetch job details");
      }
    } catch (err) {
      console.error(err);
      alert("Error loading job details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJob();
  }, []);                                                // run once when page loads

  //  Handle input field updates
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  //  Handle form submission (update job)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`http://localhost:3000/edit_job/${job_id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
         toast.success("Job updated successfully!");
        // alert(" Job updated successfully!");
        navigate("/my_jobs");
      } else {
        alert(data.message || "Failed to update job");
      }
    } catch (err) {
      console.error(err);
      alert("Server error while updating job");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-gray-500">
        Loading job details...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex flex-col items-center justify-center p-6">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-2xl border border-blue-100">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          ✏️ Edit Job Details
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Title */}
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

          {/* Description */}
          <div>
            <label className="block text-gray-700 mb-2 font-medium">
              Job Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              placeholder="Write job responsibilities, required skills, etc."
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
              required
            ></textarea>
          </div>

          {/* Location */}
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

          {/* Contract Question */}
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

          {/* Buttons */}
          <div className="flex justify-between mt-6">
            <Link
              to="/my_jobs"
              className="px-5 py-2.5 bg-gray-300 hover:bg-gray-400 text-gray-800 rounded-lg font-medium transition"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition"
            >
              Update Job
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditJob;

