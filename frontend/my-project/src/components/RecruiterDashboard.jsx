import { useNavigate, Link } from "react-router-dom";
import Footer from "./Footer";

const RecruiterDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("email");
    localStorage.removeItem("password");
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handlePostjob = () => {
    navigate("/post_job");
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-white to-blue-100">
     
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
             to={"/applications"}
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

      {/* MAIN SECTION */}
      <main className="flex-grow flex items-center justify-center px-6 py-12">
        <div className="bg-white/80 backdrop-blur-md shadow-lg rounded-2xl p-10 text-center max-w-2xl border border-blue-100">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Ready to start hiring?
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Post your job openings and connect with talented candidates on{" "}
            <span className="text-blue-600 font-semibold">Jobify</span>.
          </p>

          <button
            onClick={handlePostjob}
            className="bg-gradient-to-r from-blue-500 to-blue-700 text-white font-semibold py-3 px-8 rounded-full shadow-lg hover:scale-105 transform transition-transform duration-200"
          >
            🚀 Post a Job Now
          </button>
        </div>
      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
};

export default RecruiterDashboard;

