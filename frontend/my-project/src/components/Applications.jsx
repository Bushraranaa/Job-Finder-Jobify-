import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Footer from "./Footer";

function Applications() {
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  //  Logout function
  const handleLogout = () => {
    localStorage.removeItem("email");
    localStorage.removeItem("password");
    localStorage.removeItem("token");
    navigate("/login");
  };

  // Fetch all jobs posted by this recruiter
  const fetchJobs = async () => {
    try {
      const res = await fetch("http://localhost:3000/my_jobs", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) {
        setJobs(data);
      } else {
        alert("Failed to fetch jobs.");
      }
    } catch (err) {
      console.error(err);
      alert("Server error while fetching jobs.");
    } finally {
      setLoading(false);
    }
  };

  //  Fetch applications for a selected job
  const fetchApplications = async (job_id) => {
    try {
      const res = await fetch(`http://localhost:3000/applications/${job_id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) {
        setApplications(data);
        setSelectedJob(job_id);
      } else {
        alert("Failed to fetch applications.");
      }
    } catch (err) {
      console.error(err);
      alert("Server error while fetching applications.");
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-lg text-gray-600">
        Loading applications...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex flex-col">
      {/* HEADER */}
      <header className="bg-white shadow-md sticky top-0 z-10">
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
              to="/recruiter-dashboard"
              className="text-gray-700 font-medium hover:text-blue-600 transition"
            >
              Home
            </Link>
            <Link
              to="/my_jobs"
              className="text-gray-700 font-medium hover:text-blue-600 transition"
            >
              Job Listings
            </Link>
            <Link
              to="/applications"
              className="text-gray-700 font-medium hover:text-blue-600 transition"
            >
              Applications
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

      {/* MAIN SECTION */}
      <main className="flex-grow p-8 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Job Applications
        </h2>

        {/* JOB LIST posted by specific recruiter*/}
        {jobs.length === 0 ? (
          <p className="text-center text-gray-600">
            You haven’t posted any jobs yet.
          </p>
        ) : (
          <div className="grid lg:grid-cols-3 gap-6 mb-8">
            {jobs.map((job) => (
              <div
                key={job.job_id}
                className={`p-5 rounded-xl border cursor-pointer transition-all ${
                  selectedJob === job.job_id
                    ? "border-blue-500 bg-blue-50 shadow-md"
                    : "border-gray-200 bg-white hover:shadow-sm"
                }`}
                onClick={() => fetchApplications(job.job_id)}
              >
                <h3 className="text-lg font-semibold text-gray-800 mb-2 capitalize">
                  {job.title}
                </h3>
                <p className="text-sm text-gray-600 mb-1 capitalize">
                  📍 {job.location}
                </p>
                <p className="text-sm text-gray-600 mb-1">
                  💬 {job.contract_question}
                </p>
                <p className="text-sm text-gray-500">
                  {job.description.length > 80
                    ? job.description.slice(0, 80) + "..."
                    : job.description}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* APPLICATIONS LIST  when recruiter click on the job he can see who applied to that job*/}
        {selectedJob && (
          <div className="bg-white shadow-lg rounded-2xl p-6">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Applicants for this Job
            </h3>

            {applications.length === 0 ? (
              <p className="text-gray-500">
                No one has applied for this job yet.
              </p>
            ) : (
              <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
                <thead className="bg-blue-100">
                  <tr>
                    <th className="py-3 px-4 text-left text-gray-700 font-semibold">Full Name</th>
                    <th className="py-3 px-4 text-left text-gray-700 font-semibold">Email</th>
                    <th className="py-3 px-4 text-left text-gray-700 font-semibold">Phone</th>
                    <th className="py-3 px-4 text-left text-gray-700 font-semibold">Gender</th>
                    <th className="py-3 px-4 text-left text-gray-700 font-semibold">Answer</th>
                    <th className="py-3 px-4 text-left text-gray-700 font-semibold">Resume</th>
                  </tr>
                </thead>
                <tbody>
                  {applications.map((app, idx) => (
                    <tr
                      key={idx}
                      className="border-t hover:bg-gray-50 transition"
                    >
                      <td className="py-3 px-4 capitalize">{app.full_name}</td>
                      <td className="py-3 px-4">{app.email}</td>
                      <td className="py-3 px-4">{app.phone}</td>
                      <td className="py-3 px-4 capitalize">{app.gender}</td>
                      <td className="py-3 px-4 capitalize">{app.contract_answer}</td>
                      <td className="py-3 px-4">{app.resume}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default Applications;
