import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Footer from "./Footer";
import {
  Table,
  Input,
  Select,
  Space,
  Button,
  DatePicker,
  Modal,
  Form,
 Spin,
} from "antd";
import TextArea from "antd/es/input/TextArea";
import { EditOutlined, DeleteOutlined, LoadingOutlined } from "@ant-design/icons";
import { toast } from "react-toastify";

const { RangePicker } = DatePicker;
const { Option } = Select;

function JobListing() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState("");
  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState("");
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const [selectedJob, setSelectedJob] = useState("");
  const [isDeleteModelVisible, setIsDeleteModelVisible] = useState(false);

  const [editingJob, setEditingJob] = useState(null);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  //----------------------------------------FETCH JOBS----------------------\\
  const fetchJobs = async (location = "") => {
    try {
      let url = "http://localhost:3000/my_jobs";
      if (location) url = `http://localhost:3000/location?location=${location}`; //fetch the job that has the selected city

      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      if (res.ok) {
        const sortedJobs = data.sort((a, b) => b.job_id - a.job_id);
        setJobs(sortedJobs);
      } else {
        toast.error(data.message || "Failed to fetch jobs");
      }
    } catch (err) {
      console.error(err);
      toast.error("Error while fetching jobs");
    } finally {
      setLoading(false);
    }
  };

  // -------------- FETCH CITIES -----------\\
  const fetchCities = async () => {
    try {
      const res = await fetch("http://localhost:3000/cities", {
        headers: { Authorization: `Bearer ${token}` },
      });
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
      toast.error("Error while fetching cities");
    }
  };

  const handleRange = (range, rangeString) => {
    if (!rangeString[0] && !rangeString[1]) {
      fetchJobs();
    } else {
      fetchJobsByRange(rangeString);
    }
  };

  const fetchJobsByRange = async (rangeString) => {
    try {
      const res = await fetch(
        `http://localhost:3000/jobs/date-range?startDate=${rangeString[0]}&endDate=${rangeString[1]}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const data = await res.json();
      if (res.ok) {
        setJobs(data);
      } else {
        alert(data.message || "failed");
      }
    } catch (err) {
      console.error(err);
      alert("Error while fetching jobs by range");
    }
  };

  // ====== COLUMNS ======
  const columns = [
    {
      title: "Title",
      dataIndex: "title",
      key: "title",
      sorter: (a, b) => a.title.localeCompare(b.title),
      filteredValue: [searchText],
      onFilter: (value, record) => {
        return record.title.toLowerCase().includes(value.toLowerCase());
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
      key: "actions",
      render: (_, record) => {
        return (
          <>
            <EditOutlined
              style={{ color: "blue", marginLeft: 12 }}
              onClick={() => handleEditClick(record)}
            />

            <DeleteOutlined
              style={{ color: "red", marginLeft: 15 }}
              onClick={() => handleDelete(record.job_id)}
            />
          </>
        );
      },
    },
  ];
 

  // const handleDelete = async (job_id) => {
  //   try {
  //     const res = await fetch(`http://localhost:3000/delete_job/${job_id}`, {
  //       method: "DELETE",
  //       headers: { Authorization: `Bearer ${token}` },
  //     });

  //     const data = await res.json();
  //     if (res.ok) {
  //       toast.success("Job deleted successfully");
  //       setJobs(jobs.filter((job) => job.job_id !== job_id));
  //     } else {
  //       toast.error(data.message || "Failed to delete job");
  //     }
  //   } catch (err) {
  //     console.error(err);
  //     toast.error("error while deleting job");
  //   }
  // };

  // ====== DELETE ======
  // const handleDelete = async (job_id) => {
  //   const confirmDelete = confirm("Are you sure you want to delete this job?");
  //   if (!confirmDelete) return;

  //   try {
  //     const res = await fetch(`http://localhost:3000/delete_job/${job_id}`, {
  //       method: "DELETE",
  //       headers: { Authorization: `Bearer ${token}` },
  //     });

  //     const data = await res.json();

  //     if (res.ok) {
  //       toast.success("Job deleted successfully!");

  //       setJobs(jobs.filter((job) => job.job_id !== job_id));
  //     } else {
  //       toast.error(data.message || "Failed to delete job");
  //     }
  //   } catch (err) {
  //     console.error(err);
  //     toast.error("error while deleting job");
  //   }
  // };

  // ====== LOGOUT ======
  const handleLogout = () => {
    localStorage.removeItem("email");
    localStorage.removeItem("password");
    localStorage.removeItem("token");
    toast.success("Logout success");
    navigate("/login");
  };

  // ====== USE EFFECT ======
  useEffect(() => {
    fetchJobs();
    fetchCities();
  }, []);

  // ====== CITY CHANGE ======
  const handleCityChange = (value) => {
    setSelectedCity(value);
    fetchJobs(value);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-lg text-gray-600">
        Loading jobs...
      </div>
    );
  }

  const handleEditClick = (record) => {
    setEditingJob(record);
    form.setFieldsValue(record);

    setIsModalVisible(true);
  };

  const handleDelete = (job_id) => {
    setSelectedJob(job_id);
    setIsDeleteModelVisible(true);
  };

  // const confirmDelete = () => {
  //   selectedJob(null);
  //    setIsDeleteModelVisible(false);
  // }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* HEADER */}
      <header className="bg-white/70 shadow-md sticky top-0 z-10">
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
              to="/post_job"
              className="text-gray-700 font-medium hover:text-blue-600 transition-colors"
            >
              Post Job
            </Link>
            <Link
              to="/applications"
              className="text-gray-700 font-medium hover:text-blue-600 transition-colors"
            >
              Applications
            </Link>
          </nav>

          <button
            onClick={handleLogout}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-full shadow-md transition-all"
          >
            Logout
          </button>
        </div>
      </header>

      {/* MAIN */}
      <h1 className="text-3xl font-semibold text-gray-800 mb-8 mt-5 text-center">
        My Posted Jobs
      </h1>

      <div style={{ padding: 20 }}>
        <div className="flex flex-wrap gap-4 items-center justify-center mb-6">
          {/* OPEN MODAL BUTTON */}
          <Button
            type="primary"
            onClick={() => {
              setIsModalVisible(true);
              setEditingJob(null);
              form.resetFields();
            }}
            style={{ borderRadius: 20 }}
          >
            Post a Job
          </Button>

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

          <RangePicker
            allowClear
            style={{ marginLeft: 20 }}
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

        {/* ====== CREATE JOB MODAL ====== */}
        <div>
          <Modal
            title={editingJob ? "Edit Job" : "Create New Job"}
            open={isModalVisible}
            onCancel={() => {
              setIsModalVisible(false);
              setEditingJob(null);
              form.resetFields();
            }}
            footer={null}
            centered
          >
            <Form
              form={form}
              layout="vertical"
              onFinish={async (values) => {
                try {
                  let res;

                  if (editingJob) {
                    console.log("Editing job:", editingJob);

                    res = await fetch(
                      `http://localhost:3000/edit_job/${editingJob.job_id}`,
                      {
                        method: "PUT",
                        headers: {
                          "Content-Type": "application/json",
                          Authorization: `Bearer ${token}`,
                        },
                        body: JSON.stringify(values),
                      }
                    );
                  } else {
                    res = await fetch("http://localhost:3000/post_job", {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                      },
                      body: JSON.stringify(values),
                    });
                  }
                  const data = await res.json();

                  if (res.ok) {
                    toast.success(
                      editingJob
                        ? "Job Updated successfully"
                        : "Job posted successfully!"
                    );
                    fetchJobs(); // refresh table
                    setIsModalVisible(false);
                    form.resetFields();
                    setEditingJob(null);
                    setLoading(true);

                     
                  } else {
                    toast.error(data.message || "Failed to post job");
                  }
                } catch (err) {
                  console.error(err);
                  toast.error("Error while posting job");
                }
              }}
            >
              <Form.Item
                label="Job Title"
                name="title"
                rules={[
                  { required: true, message: "Please enter job title" }

                  // {
                  //   validator: (_, value) => {
                  //     const words = value
                  //       ? value.split(" ").filter(Boolean).length
                  //       : 0;
                  //       if( words > 30){
                  //     return Promise.reject("Title cannot be more than 30 words");
                  //       // : Promise.resolve();
                  //       }
                  //       //  return Promise.resolve();
                  //   },
                  // },
                ]}
              >
                <Input placeholder="Enter job title" />
              </Form.Item>

              <Form.Item
                label="Description"
                name="description"
                rules={[
                  { required: true, message: "Please enter job description" },
                ]}
              >
                <TextArea rows={4} placeholder="Enter job description" />
              </Form.Item>

              <Form.Item
                label="Location"
                name="location"
                rules={[{ required: true, message: "Please enter location" }]}
              >
                <Input placeholder="Enter location" />
              </Form.Item>

              <Form.Item
                label="Contract Question"
                name="contract_question"
                rules={[
                  { required: true, message: "Please enter contract question" },
                ]}
              >
                <Input placeholder="Will you sign a 1-year contract?" />
              </Form.Item>

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  block
                  style={{ marginTop: 12 }}
                  
                >
                  Submit
                </Button>
                               
              </Form.Item>
            </Form>
          </Modal>
        </div>

        <div>
          <Modal
            title={"delete job"}
            open={isDeleteModelVisible}
            onCancel={() => {
              setIsDeleteModelVisible(false);
              setSelectedJob(null);
            }}
            footer={[
              <Button
                key="cancel"
                onClick={() => setIsDeleteModelVisible(false)}
              >
                Cancel
              </Button>,
              <Button
                key="delete"
                type="primary"
                danger
                htmlType="submit"
                form="deleteForm"
              >
                Delete
              </Button>,
            ]}
            centered
          >
            <Form
              form={form}
              name="deleteForm"
              layout="vertical"
              onFinish={async () => {
                try {
                  const job_id = selectedJob;
                  const res = await fetch(
                    `http://localhost:3000/delete_job/${job_id}`,
                    {
                      method: "DELETE",
                      headers: { Authorization: `Bearer ${token}` },
                    }
                  );

                  const data = await res.json();
                  if (res.ok) {
                    toast.success("Job deleted successfully");
                    setIsDeleteModelVisible(false);
                    setSelectedJob(null);
                    form.resetFields();

                    setJobs((prevJobs) =>
                      prevJobs.filter((job) => job.job_id !== job_id)
                    );
                  } else {
                    toast.error(data.message || "Failed to delete job");
                  }
                } catch (err) {
                  console.error(err);
                  toast.error("error while deleting job");
                }
              }}
            >
              <Form.Item>
                <p>Are you sure you want to delete this Job? </p>
              </Form.Item>
            </Form>
          </Modal>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default JobListing;
