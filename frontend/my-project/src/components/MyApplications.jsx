import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Footer from "./Footer";


function MyApplications() {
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

  //  Fetch applied jobs for job seeker
  const fetchMyApplications = async () => {
    try {
      const res = await fetch("http://localhost:3000/my_applications", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (res.ok) {
        setApplications(data);
      } else {
        alert(data.message || "Failed to fetch your applications");
      }
    } catch (err) {
      console.error(err);
      alert("Server error while fetching applications");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyApplications();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-gray-500">
        Loading your applications...
      </div>
    );
  }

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
              to="/findjobs"
              className="text-gray-700 font-medium hover:text-blue-600 transition"
            >
              Find Jobs
            </Link>
            <Link
              to="/my-applications"
              className="text-blue-600 font-semibold border-b-2 border-blue-600"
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

      {/* MAIN SECTION */}
      <main className="flex-grow p-8 max-w-6xl mx-auto w-full">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          My Applications
        </h2>

        {applications.length === 0 ? (
          <p className="text-center text-gray-500 mt-10">
            You haven’t applied to any jobs yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {applications.map((app) => (
              <div
                key={app.app_id}
                className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all"
              >
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {app.title}
                </h3>
                <p className="text-gray-600 mb-2">
                  {app.description.length > 100
                    ? app.description.slice(0, 100) + "..."
                    : app.description}
                </p>
                <p className="text-gray-500 mb-1">
                  📍 <strong>Location:</strong> {app.location}
                </p>
                <p className="text-gray-500 mb-1">
                  💬 <strong>Contract Question:</strong> {app.contract_answer}
                </p>
                <p className="text-gray-500 mb-3">
                  🧍 <strong>Gender:</strong> {app.gender}
                </p>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default MyApplications;
