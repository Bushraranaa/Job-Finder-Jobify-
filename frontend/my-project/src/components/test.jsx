//simple job listing

// import { useEffect, useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { FaTrashAlt, FaEdit } from "react-icons/fa";
// import { toast } from "react-toastify";
// import Footer from "./Footer";

// function JobListing() {
//   const [jobs, setJobs] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();
//   const token = localStorage.getItem("token");

//   //  Logout handler
//   const handleLogout = () => {
//     localStorage.removeItem("email");
//     localStorage.removeItem("password");
//     localStorage.removeItem("token");
//     navigate("/login");
//   };

//   //  Fetch jobs created by this recruiter
//   const fetchJobs = async () => {
//     try {
//       const res = await fetch("http://localhost:3000/my_jobs", {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       const data = await res.json();

//       if (res.ok) {
//         // Sort jobs so newest (highest job_id) appears first
//         const sortedJobs = data.sort((a, b) => b.job_id - a.job_id);
//         setJobs(sortedJobs);
//       } else {
//         alert(data.message || "Failed to fetch jobs");
//       }
//     } catch (err) {
//       console.error(err);
//       alert("error while fetching jobs");
//     } finally {
//       setLoading(false);
//     }
//   };

//    //Delete job
//   const handleDelete = async (job_id) => {
//     const confirmDelete = confirm("Are you sure you want to delete this job?");
//     if (!confirmDelete) return;

//     try {
//       const res = await fetch(`http://localhost:3000/delete_job/${job_id}`, {
//         method: "DELETE",
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       const data = await res.json();

//       if (res.ok) {
//         toast.success("Job deleted successfully!");
//         // alert(" Job deleted successfully!");
//         setJobs(jobs.filter((job) => job.job_id !== job_id));
//       } else {
//         // handle backend message (e.g. people already applied)
//         alert(data.message || "Failed to delete job");
//       }
//     } catch (err) {
//       console.error(err);
//       alert("Server error while deleting job");
//     }
//   };

//    // Edit job → navigate to edit form
//   const handleEdit = (job_id) => {
//     navigate(`/edit_job/${job_id}`);
//   };

//   useEffect(() => {
//     fetchJobs();
//   }, []);

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-screen text-lg text-gray-600">
//         Loading jobs...
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-white to-blue-100">
//       {/* HEADER */}
//       <header className="bg-white/70 shadow-md sticky top-0 z-10">
//         <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
//           <div className="flex items-center space-x-3">
//             <img
//               src="/job-search_2188782.png"
//               alt="Logo"
//               className="h-10 w-10 object-contain"
//             />
//             <h1 className="text-2xl font-bold text-blue-600 tracking-wide">
//               Jobify
//             </h1>
//           </div>

//           <nav className="flex items-center space-x-8">
//             <Link
//               to="/recruiter-dashboard"
//               className="text-gray-700 font-medium hover:text-blue-600 transition-colors"
//             >
//               Home
//             </Link>
//             <Link
//               to="/my_jobs"
//               className="text-gray-700 font-medium hover:text-blue-600 transition-colors"
//             >
//               Job Listings
//             </Link>
//             <Link
//               to="/post_job"
//               className="text-gray-700 font-medium hover:text-blue-600 transition-colors"
//             >
//               Post Job
//             </Link>
//             <Link
//               to="/applications"
//               className="text-gray-700 font-medium hover:text-blue-600 transition-colors"
//             >
//               Applications
//             </Link>
//           </nav>

//           <button
//             onClick={handleLogout}
//             className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-full shadow-md transition-all"
//           >
//             Logout
//           </button>
//         </div>
//       </header>

//       {/* JOB LIST SECTION */}
//       <main className="flex-grow max-w-5xl mx-auto px-4 py-10">
//         <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
//           My Posted Jobs
//         </h1>

//         {jobs.length === 0 ? (
//           <p className="text-center text-gray-500">
//             You haven’t posted any jobs yet.
//           </p>
//         ) : (
//           <ul className="divide-y divide-gray-200 bg-white/80 shadow-lg rounded-2xl border border-blue-100">
//             {jobs.map((job) => (
//               <li
//                 key={job.job_id}
//                 className="flex justify-between items-center px-6 py-5 hover:bg-blue-50 transition"
//               >
//                 <div>
//                   <h2 className="text-xl font-semibold text-gray-800">
//                     {job.title}
//                   </h2>
//                   <p className="text-gray-600 text-sm line-clamp-2">
//                     {job.description}
//                   </p>
//                   <p className="text-sm text-gray-500 mt-1">
//                     📍 <span className="font-medium">{job.location}</span>
//                   </p>
//                   <p className="text-sm text-gray-500">
//                     💬 {job.contract_question}
//                   </p>
//                 </div>

//                 <div className="flex gap-4 items-center">
//                   <button
//                     onClick={() => handleEdit(job.job_id)}
//                     className="text-blue-600 hover:text-blue-800"
//                     title="Edit Job"
//                   >
//                     <FaEdit size={20} />
//                   </button>
//                   <button
//                     onClick={() => handleDelete(job.job_id)}
//                     className="text-red-500 hover:text-red-700"
//                     title="Delete Job"
//                   >
//                     <FaTrashAlt size={18} />
//                   </button>
//                 </div>
//               </li>
//             ))}
//           </ul>
//         )}
//       </main>

//       <Footer />
//     </div>
//   );
// }

// export default JobListing;





// job listing using tanstack table tailwind and shad-cn


import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaTrashAlt, FaEdit } from "react-icons/fa";
// import { toast } from "react-toastify";
import Footer from "./Footer";
// import { Table, Input, Button, Space } from "antd";
import { SearchOutlined } from "@ant-design/icons";

import {
  createColumnHelper,     
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
  getPaginationRowModel,
} from "@tanstack/react-table";

import {
  ArrowUpDown,
  Mail,
  Phone,
  Search,
  User,
  ChevronsLeft,
  ChevronLeft,
  ChevronsRight,
  ChevronRight,

} from "lucide-react";

import {
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from "@/components/ui/table";

const columnHelper = createColumnHelper();

const columns = [
  columnHelper.accessor("title", {
    cell: (info) => info.getValue(),
    header: () => (
      <span className="flex items-center">
        <User className="mr-2" size={16} /> Title  <ArrowUpDown className="ml-2" size={14} />
      </span>
    ),
    enableSorting: true,
  }),

  columnHelper.accessor("description", {
    cell: (info) => info.getValue(),
    header: () => (
      <span className="flex items-center">
        <User className="mr-2" size={16} /> Description  <ArrowUpDown className="ml-2" size={14} />
      </span>
     
    ),
    enableSorting: true,
  }),
  columnHelper.accessor("location", {
    // id: "email",
    cell: (info) => (
      <span className="italic text-blue-600">{info.getValue()}</span>
    ),
    header: () => (
      <span className="flex items-center">
        <Mail className="mr-2" size={16} /> Location
      </span>
    ),
    enableSorting: false,
  }),
  columnHelper.accessor("contract_question", {
    header: () => (
      <span className="flex items-center">
        <Phone className="mr-2" size={16} /> Question
      </span>
    ),
    cell: (info) => info.getValue(),
    enableSorting: false,
  }),
];



function JobListing() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
 const navigate = useNavigate();
  const token = localStorage.getItem("token");



    const [sorting, setSorting] =useState([]);
    const [globalFilter, setGlobalFilter] = useState("");
  

    
  //  Fetch jobs created by this recruiter
  const fetchJobs = async () => {
    try {
      const res = await fetch("http://localhost:3000/my_jobs", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();

      if (res.ok) {
        // Sort jobs so newest (highest job_id) appears first
        const sortedJobs = data.sort((a, b) => b.job_id - a.job_id);
        setJobs(sortedJobs);
      } else {
        alert(data.message || "Failed to fetch jobs");
      }
    } catch (err) {
      console.error(err);
      alert("error while fetching jobs");
    } finally {
      setLoading(false);
    }
  };

    const table = useReactTable({
      data: jobs,
      columns,
      state: {
        sorting,
        globalFilter,
      },
      initialState: {
        pagination: {
          pageSize: 5,
        },
      },
     
      getCoreRowModel: getCoreRowModel(),
  
      onSortingChange: setSorting,
      getSortedRowModel: getSortedRowModel(),
  
      onGlobalFilterChange: setGlobalFilter,
      getFilteredRowModel: getFilteredRowModel(),
  
      getPaginationRowModel: getPaginationRowModel(),
  
  
    });

  //  Logout handler
  const handleLogout = () => {
    localStorage.removeItem("email");
    localStorage.removeItem("password");
    localStorage.removeItem("token");
    navigate("/login");
  };


  useEffect(() => {
    fetchJobs();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-lg text-gray-600">
        Loading jobs...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-white to-blue-100">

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
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          My Posted Jobs
        </h1>

        
      


     <div className="flex flex-col min-h-screen max-w-4xl mx-auto py-5 px-4 sm:px-6 lg:px-8">
       <div className="mb-4 relative">
         <input
           value={globalFilter ?? ""}
           onChange={(e) => setGlobalFilter(e.target.value)}
           placeholder="Search..."
           className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
         />
         <Search
           className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
           size={20}
         />
       </div>
 
       <div className="overflow-x-auto bg-white shadow-md rounded-lg">
         <Table className="min-w-full divide-y divide-gray-200">
           <TableHeader className="bg-gray-50">
             {table.getHeaderGroups().map((headerGroup) => (
               <TableRow key={headerGroup.id}>
                 {headerGroup.headers.map((header) => (
                   <TableHead
                     key={header.id}
                     className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                   >
                     <div
                     className = {
                          header.column.getCanSort()
                           ? "cursor-pointer select-none flex items-center"
                           : ""
                     }
                         onClick = { header.column.getToggleSortingHandler()}
                       
                     >
                       {flexRender(
                         header.column.columnDef.header,
                         header.getContext()
                       )}
                      
                     </div>
                   </TableHead>
                 ))}
               </TableRow>
             ))}
           </TableHeader>
           <TableBody className="bg-white divide-y divide-gray-200">
             {table.getRowModel().rows.map((row) => (
               <TableRow key={row.id} className="hover:bg-gray-50">
                 {row.getVisibleCells().map((cell) => (
                   <TableCell
                     key={cell.id}
                     className="px-6 py-4 whitespace-nowrap text-sm text-gray-500"
                   >
                     {flexRender(cell.column.columnDef.cell, cell.getContext())}
                   </TableCell>
                 ))}
               </TableRow>
             ))}
           </TableBody>
         </Table>
       </div>
 
            <div className="flex flex-col sm:flex-row justify-between items-center mt-4 text-sm text-gray-700">
         <div className="flex items-center mb-4 sm:mb-0">
           <span className="mr-2">Items per page</span>
           <select
             className="border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 p-2"
             value={table.getState().pagination.pageSize}
             onChange={(e) => {
               table.setPageSize(Number(e.target.value));
             }}
           >
             {[5, 10, 20, 30].map((pageSize) => (
               <option key={pageSize} value={pageSize}>
                 {pageSize}
               </option>
             ))}
           </select>
         </div>
 
         <div className="flex items-center space-x-2">
           <button
             className="p-2 rounded-md bg-gray-100 text-gray-600 hover:bg-gray-200 disabled:opacity-50"
             onClick={() => table.setPageIndex(0)}
             disabled={!table.getCanPreviousPage()}
           >
             <ChevronsLeft size={20} />
           </button>
 
           <button
             className="p-2 rounded-md bg-gray-100 text-gray-600 hover:bg-gray-200 disabled:opacity-50"
             onClick={() => table.previousPage()}
             disabled={!table.getCanPreviousPage()}
           >
             <ChevronLeft size={20} />
           </button>
 
           <span className="flex items-center">
             <input
               min={1}
               max={table.getPageCount()}
               type="number"
               value={table.getState().pagination.pageIndex + 1}
               onChange={(e) => {
                 const page = e.target.value ? Number(e.target.value) - 1 : 0;
                 table.setPageIndex(page);
               }}
               className="w-16 p-2 rounded-md border border-gray-300 text-center"
             />
             <span className="ml-1">of {table.getPageCount()}</span>
           </span>
 
           <button
             className="p-2 rounded-md bg-gray-100 text-gray-600 hover:bg-gray-200 disabled:opacity-50"
             onClick={() => table.nextPage()}
             disabled={!table.getCanNextPage()}
           >
             <ChevronRight size={20} />
           </button>
 
           <button
             className="p-2 rounded-md bg-gray-100 text-gray-600 hover:bg-gray-200 disabled:opacity-50"
             onClick={() => table.setPageIndex(table.getPageCount() - 1)}
             disabled={!table.getCanNextPage()}
           >
             <ChevronsRight size={20} />
           </button>
         </div>
       </div>
     </div>

     <Footer />
     </div>
   );
}

export default JobListing;




// findjobs.jsx file untouched

// import { useEffect, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import Footer from "./Footer";
// import { Table, Input, Select, Space } from "antd";

// const { Option } = Select;

// function Findjobs() {
//   const [jobs, setJobs] = useState([]);
//   const [filteredJobs, setFilteredJobs] = useState([]);
//   const [locationFilter, setLocationFilter] = useState("");
//   const [searchText, setSearchText] = useState("");
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();
//   const token = localStorage.getItem("token");

//   //  Logout
//   const handleLogout = () => {
//     localStorage.removeItem("email");
//     localStorage.removeItem("password");
//     localStorage.removeItem("token");
//     navigate("/login");
//   };

//   //  Fetch all jobs
//   const fetchJobs = async () => {
//     try {
//       const res = await fetch("http://localhost:3000/all_jobs", {
//         method: "GET",
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });
//       const data = await res.json();

//       if (res.ok) {
//         setJobs(data);
//         setFilteredJobs(data);
//       } else {
//         alert(data.message || "Failed to fetch jobs");
//       }
//     } catch (err) {
//       console.error(err);
//       alert("Server error while fetching jobs");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchJobs();
//   }, []);

//   //  Filter jobs by location
//   const handleFilter = (e) => {
//     const location = e.target.value.toLowerCase();
//     setLocationFilter(location);
//     const filtered = jobs.filter((job) =>
//       job.location.toLowerCase().includes(location)
//     );
//     setFilteredJobs(filtered);
//   };

//   // Navigate to Apply Job Page
//   const handleApply = (job_id) => {
//     navigate(`/apply_job/${job_id}`);
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-screen text-lg text-gray-600">
//         Loading jobs...
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex flex-col">
//       {/* HEADER */}
//       <header className="bg-white/80 shadow-md sticky top-0 z-10">
//         <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
//           <div className="flex items-center space-x-3">
//             <img
//               src="/job-search_2188782.png"
//               alt="Logo"
//               className="h-10 w-10"
//             />
//             <h1 className="text-2xl font-bold text-blue-600">Jobify</h1>
//           </div>

//           <nav className="flex items-center space-x-8">
//             <Link
//               to="/jobseeker-dashboard"
//               className="text-gray-700 font-medium hover:text-blue-600 transition"
//             >
//               Home
//             </Link>
//             <Link
//               to="/my-applications"
//               className="text-gray-700 font-medium hover:text-blue-600 transition"
//             >
//               My Applications
//             </Link>
//           </nav>

//           <button
//             onClick={handleLogout}
//             className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-full shadow-md transition"
//           >
//             Logout
//           </button>
//         </div>
//       </header>

//       {/* MAIN SECTION */}
//       <main className="flex-grow p-8 max-w-7xl mx-auto">
//         <div className="flex flex-col md:flex-row justify-between items-center mb-8">
//           <h2 className="text-3xl font-bold text-gray-800 mb-4 md:mb-0">
//             Available Jobs
//           </h2>
//           <input
//             type="text"
//             placeholder="Filter by location (e.g., Karachi)"
//             value={locationFilter}
//             onChange={handleFilter}
//             className="w-80 border border-gray-300 rounded-full px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-sm"
//           />
//         </div>

//         {filteredJobs.length === 0 ? (
//           <p className="text-center text-gray-500 mt-10">
//             No jobs found for this location.
//           </p>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {filteredJobs.map((job) => (
//               <div
//                 key={job.job_id}
//                 className="bg-white/90 border border-blue-100 rounded-2xl shadow-md hover:shadow-xl p-6 transition-all duration-200"
//               >
//                 <h3 className="text-xl font-semibold text-gray-800 mb-2">
//                   {job.title}
//                 </h3>
//                 <p className="text-gray-600 text-sm mb-3">
//                   {job.description.length > 100
//                     ? job.description.slice(0, 100) + "..."
//                     : job.description}
//                 </p>
//                 <p className="text-gray-500 text-sm mb-2">
//                   📍 Location: {job.location}
//                 </p>
//                 <p className="text-gray-500 text-sm mb-4">
//                   📝 {job.contract_question}
//                 </p>

//                 <div className="flex flex-col gap-3">
//                   <button
//                     onClick={() => handleApply(job.job_id)}
//                     className="bg-gradient-to-r from-blue-500 to-blue-700 text-white py-2 rounded-lg font-semibold hover:scale-105 transition-transform"
//                   >
//                     Apply Now
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </main>

//       <Footer />
//     </div>
//   );
// }

// export default Findjobs;


//joblisting.jsx

// import { useEffect, useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import Footer from "./Footer";
// import { Table, Input, Select, Space, Button, DatePicker } from "antd";
// import { EditOutlined, DeleteOutlined } from "@ant-design/icons";

// const { RangePicker } = DatePicker;


// const { Option } = Select;

// function JobListing() {
//   const [jobs, setJobs] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchText, setSearchText] = useState("");
//   const [cities, setCities] = useState([]);
//   const [selectedCity, setSelectedCity] = useState("");
//   const token = localStorage.getItem("token");
//   const navigate = useNavigate();

//   // ====== FETCH JOBS ======
//   const fetchJobs = async (location = "") => {
//     try {
//       let url = "http://localhost:3000/my_jobs";
//       if (location) url = `http://localhost:3000/location?location=${location}`; //fatch the job that has the selected city

//       const res = await fetch(url, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       const data = await res.json();
//       if (res.ok) {
//         const sortedJobs = data.sort((a, b) => b.job_id - a.job_id);
//         setJobs(sortedJobs);
//       } else {
//         alert(data.message || "Failed to fetch jobs");
//       }
//     } catch (err) {
//       console.error(err);
//       alert("Error while fetching jobs");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ====== FETCH CITIES ======
//   const fetchCities = async () => {
//     try {
//       const res = await fetch(
//         "http://localhost:3000/cities", //fatch all jobs to display in the dropdown
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );
//       const data = await res.json();
//       // Assuming API returns an array of objects like [{ location: "Lahore" }, ...]
//       // setCities(data.map((city) => city.location));
//       const uniqueCities = [
//         ...new Set(
//           data.map(
//             (city) =>
//               city.location.charAt(0).toUpperCase() +
//               city.location.slice(1).toLowerCase()
//           )
//         ),
//       ];
//       setCities(uniqueCities);
//     } catch (err) {
//       console.error(err);
//       alert("Error while fetching cities");
//     }
//   };

//   const handleRange = (range, rangeString) => {
//     if (!rangeString[0] && !rangeString[1]) {
//       fetchJobs();
//     } else {
//       fetchJobsByRange(rangeString);
//     }
//   };

//   /////////////////////////////////////////////////////////////

//   const fetchJobsByRange = async (rangeString) => {
//     try {
//       const res = await fetch(
//         `http://localhost:3000/jobs/date-range?startDate=${rangeString[0]}&endDate=${rangeString[1]}`,
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );
//       const data = await res.json();
//       if (res.ok) {
//         setJobs(data);
//       } else {
//         alert(data.message || "failed");
//       }
//     } catch (err) {
//       console.error(err);
//       alert("Error while fetching jobs by range");
//     }
//   };

//   // ====== COLUMNS ======
//   const columns = [
//     {
//       title: "Title",
//       dataIndex: "title",
//       key: "title",
//       sorter: (a, b) => a.title.localeCompare(b.title),
//       filteredValue: [searchText],
//       onFilter: (value, record) => {
//         return record.title.toLowerCase().includes(value.toLowerCase());
//       },
//     },
//     {
//       title: "Description",
//       dataIndex: "description",
//       key: "description",
//       render: (text) => (
//         <span>{text.length > 50 ? text.substring(0, 50) + "..." : text}</span>
//       ),
//     },
//     {
//       title: "Location",
//       dataIndex: "location",
//       key: "location",
//     },
//     {
//       title: "Contract Question",
//       dataIndex: "contract_question",
//       key: "contract_question",
//     },
//     {
//       // title: 'Actions',
//       key: "actions",
//       render: () => {
//         return (
//           <>
//             <EditOutlined
//               style={{ color: "blue", marginLeft: 12 }}
//               onClick={handleEdit}
//             />
//             <DeleteOutlined
//               style={{ color: "red", marginLeft: 15 }}
//               onClick={handleDelete}
//             />
//           </>
//         );
//       },
//     },
//   ];

//   // //  Edit job → navigate to edit form
//   const handleEdit = (job_id) => {
//     navigate(`/edit_job/${job_id}`);
//   };

//   //  Delete job
//   const handleDelete = async (job_id) => {
//     const confirmDelete = confirm("Are you sure you want to delete this job?");
//     if (!confirmDelete) return;

//     try {
//       const res = await fetch(`http://localhost:3000/delete_job/${job_id}`, {
//         method: "DELETE",
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       const data = await res.json();

//       if (res.ok) {
//         // toast.success("Job deleted successfully!");
//         alert(" Job deleted successfully!");
//         setJobs(jobs.filter((job) => job.job_id !== job_id));
//       } else {
//         // handle backend message (e.g. people already applied)
//         alert(data.message || "Failed to delete job");
//       }
//     } catch (err) {
//       console.error(err);
//       alert("Server error while deleting job");
//     }
//   };

//   // ====== LOGOUT ======
//   const handleLogout = () => {
//     localStorage.removeItem("email");
//     localStorage.removeItem("password");
//     localStorage.removeItem("token");
//     navigate("/login");
//   };

//   // ====== USE EFFECT ======
//   useEffect(() => {
//     fetchJobs();
//     fetchCities();
//   }, []);

//   const handleOnClick = () => {
//     navigate("/post_job");
//   };

//   // ====== HANDLERS ======
//   const handleCityChange = (value) => {
//     setSelectedCity(value);
//     fetchJobs(value); // fetch jobs by city from backend
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-screen text-lg text-gray-600">
//         Loading jobs...
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-white to-blue-100">
//       {/* HEADER */}
//       <header className="bg-white/70 shadow-md sticky top-0 z-10">
//         <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
//           <div className="flex items-center space-x-3">
//             <img
//               src="/job-search_2188782.png"
//               alt="Logo"
//               className="h-10 w-10 object-contain"
//             />
//             <h1 className="text-2xl font-bold text-blue-600 tracking-wide">
//               Jobify
//             </h1>
//           </div>

//           <nav className="flex items-center space-x-8">
//             <Link
//               to="/recruiter-dashboard"
//               className="text-gray-700 font-medium hover:text-blue-600 transition-colors"
//             >
//               Home
//             </Link>
//             <Link
//               to="/my_jobs"
//               className="text-gray-700 font-medium hover:text-blue-600 transition-colors"
//             >
//               Job Listings
//             </Link>
//             <Link
//               to="/post_job"
//               className="text-gray-700 font-medium hover:text-blue-600 transition-colors"
//             >
//               Post Job
//             </Link>
//             <Link
//               to="/applications"
//               className="text-gray-700 font-medium hover:text-blue-600 transition-colors"
//             >
//               Applications
//             </Link>
//           </nav>

//           <button
//             onClick={handleLogout}
//             className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-full shadow-md transition-all"
//           >
//             Logout
//           </button>
//         </div>
//       </header>

//       {/* MAIN */}
//       <h1 className="text-3xl font-semibold text-gray-800 mb-8 mt-5 text-center">
//         My Posted Jobs
//       </h1>

//       <div style={{ padding: 20 }}>
//         <div className="flex flex-wrap gap-4 items-center justify-center mb-6">
//           <Button onClick={handleOnClick}> Post a Job </Button>
//           {/* Search Bar */}
//           <Input.Search
//             placeholder="Search by title..."
//             style={{ width: 400 }}
//             onSearch={(value) => setSearchText(value)}
//             onChange={(e) => setSearchText(e.target.value)}
//             allowClear
//           />

//           {/* City Dropdown */}
//           <Space wrap>
//             <Select
//               placeholder="Filter by location"
//               style={{ width: 200 }}
//               value={selectedCity || undefined}
//               onChange={handleCityChange}
//               allowClear
//             >
//               {cities.map((city) => (
//                 <Option key={city} value={city}>
//                   {city}
//                 </Option>
//               ))}
//             </Select>
//           </Space>

//           <RangePicker
//             allowClear
//             style={{ marginLeft: 20 }}
//             onChange={handleRange}
//           />
//         </div>

//         {/* Table */}
//         <Table
//           columns={columns}
//           dataSource={jobs}
//           pagination={{ pageSize: 5 }}
//           rowKey="job_id"
//           bordered
//           style={{
//             backgroundColor: "white",
//             borderRadius: "12px",
//             boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
//           }}
//         />
//       </div>

//       <Footer />
//     </div>
//   );
// }

// export default JobListing;



            {/* <Popconfirm
              title="Delete the task"
              description="Are you sure to delete this job?"
              onConfirm={() => {
                handleDelete(record.job_id);
              }}
              okText="Yes"
              cancelText="No"
            >
              <DeleteOutlined style={{ color: "red", marginLeft: 15 }} />
            </Popconfirm> */}