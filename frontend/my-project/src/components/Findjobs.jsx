import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Footer from "./Footer";
import { Table, Input, Select, Space, Button, DatePicker } from "antd";
const { RangePicker } = DatePicker;

const { Option } = Select;

function Findjobs() {
  const [jobs, setJobs] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedCity, setSelectedCity] = useState("");
  const [cities, setCities] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");


  //  Logout
  const handleLogout = () => {
    localStorage.removeItem("email");
    localStorage.removeItem("password");
    localStorage.removeItem("token");
    navigate("/login");
  };

  //  Fetch all jobs
  const fetchJobs = async (location = "") => {
    try {
      let url = "http://localhost:3000/all_jobs";
      if (location) url = `http://localhost:3000/location?location=${location}`;   // selected location jobs.
      const res = await fetch(url, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();

      if (res.ok) {
        setJobs(data);
      } else {
        alert(data.message || "Failed to fetch jobs");
      }
    } catch (err) {
      console.error(err);
      alert("Server error while fetching jobs");
    } finally {
      setLoading(false);
    }
  };

  //useEffect for fatching jobs and cities.

  useEffect(() => {
    fetchJobs();
    fetchCities();
  }, []);

  // handle date change
  // const handleDateChange = (date, dateString) => {
  //   if (!dateString) {
  //     fetchJobs(); // if user clears date, show all jobs
  //   } else {
  //     fetchJobsByDate(dateString); // fetch jobs by date
  //   }
  // };

  // // fatching jobs by date.
  // const fetchJobsByDate = async (date) => {
  //   try {
  //     const res = await fetch(
  //       `http://localhost:3000/created_at?created_at=${date}`,     // fatch jobs that are created on selected date.
  //       {
  //         headers: { Authorization: `Bearer ${token}` },
  //       }
  //     );
  //     const data = await res.json();
  //     if (res.ok) {
  //       setJobs(data);
  //     } else {
  //       alert(data.message || "Failed to fetch jobs");
  //     }
  //   } catch (err) {
  //     console.error(err);
  //     alert("Error while fetching jobs by date");
  //   }
  // };

  //////////////////////////////////////////////////////////

  const handleRange = (range, rangeString) => {
    if(!rangeString[0] && !rangeString[1]) {
      fetchJobs();
    }else{
      fetchJobsByRange(rangeString);
    }
  };

/////////////////////////////////////////////////////////////

  const fetchJobsByRange = async (rangeString) => {
    try{
      const res = await fetch(
        `http://localhost:3000/jobs/date-range?startDate=${rangeString[0]}&endDate=${rangeString[1]}`,
        {
          headers: {Authorization: `Bearer ${token}`},
        }
      );
        const data = await res.json();
        if(res.ok) {
          setJobs(data);
        }else{
          alert(data.message || "failed");
        }
      
    }catch (err) {
      console.error(err);
      alert("Error while fetching jobs by range");
    }
  };

  /////////////////////////////////////////////////////////////


  //location change 

  const handleCityChange = (value) => {
    setSelectedCity(value);
    fetchJobs(value); // fetch jobs by city from backend
  };

  const columns = [
    {
      title: "Title",
      dataIndex: "title",
      key: "title",
      sorter: (a, b) => a.title.localeCompare(b.title),
      filteredValue: [searchText],
      onFilter: (value, record) => {
        return record.title.toLowerCase().includes(value.toLowerCase());
        //  ||
        // record.location.toLowerCase().includes(value.toLowerCase())
      },
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
      render: (text) => (
        <span>{text.length > 50 ? text.substring(0, 50) + "..." : text}</span>
      ),
    },
    {
      title: "Location",
      dataIndex: "location",
      key: "location",
    },
    {
      title: "Contract Question",
      dataIndex: "contract_question",
      key: "contract_question",
    },
    {
      title: "",
      key: "action",
      render: (text, record) => (
        <Button type="primary" onClick={() => handleApply(record)}>
          Apply
        </Button>
      ),
    },
  ];

  // Navigate to Apply Job Page
  const handleApply = (job_id) => {
    navigate(`/apply_job/${job_id}`);
  };

  // fatch cities from backend api

  const fetchCities = async () => {
    try {
      const res = await fetch(
        "http://localhost:3000/cities", //fatch all jobs cities to display in the dropdown
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const data = await res.json();
      const uniqueCities = [
        ...new Set(
          data.map(
            (city) =>
              city.location.charAt(0).toUpperCase() +
              city.location.slice(1).toLowerCase()
          )
        ),
      ];
      setCities(uniqueCities);
    } catch (err) {
      console.error(err);
      alert("Error while fetching cities");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-lg text-gray-600">
        Loading jobs...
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
      <h1 className="text-3xl font-semibold text-gray-800 mb-8 mt-5 text-center">
        All Jobs
      </h1>

      <div style={{ padding: 20 }}>
        <div className="flex flex-wrap gap-4 items-center justify-center mb-6">
          {/* Search Bar */}
          <Input.Search
            placeholder="Search by title..."
            style={{ width: 400 }}
            onSearch={(value) => setSearchText(value)}
            onChange={(e) => setSearchText(e.target.value)}
            allowClear
          />

          {/* City Dropdown */}
          <Space wrap>
            <Select
              placeholder="Filter by location"
              style={{ width: 200 }}
              value={selectedCity || undefined}
              onChange={handleCityChange}
              allowClear
            >
              {cities.map((city) => (
                <Option key={city} value={city}>
                  {city}
                </Option>
              ))}
            </Select>
          </Space>

          {/* <DatePicker
            allowClear
            style={{ marginLeft: 20,}}
            onChange={handleDateChange}
            placeholder="Filter by date"
           
          /> */}

          <RangePicker 
          allowClear
           style={{ marginLeft: 20,}}
           onChange={handleRange}
           />
        </div>

        {/* Table */}
        <Table
          columns={columns}
          dataSource={jobs}
          pagination={{ pageSize: 5 }}
          rowKey="job_id"
          bordered
          style={{
            backgroundColor: "white",
            borderRadius: "12px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          }}
        />
      </div>

      <Footer />
    </div>
  );
}

export default Findjobs;
