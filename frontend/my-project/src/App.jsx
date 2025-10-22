import { Routes, Route, Router } from "react-router-dom";
import Signup from "./components/Signup";
import Login from "./components/Login";
import RecruiterDashboard from "./components/RecruiterDashboard";
import SeekerDashboard from "./components/SeekerDashboard";
import PostJob from "./components/PostJob";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Joblisting from "./components/Joblisting";
import Editjob from "./components/Editjob";
import Applications from "./components/Applications";
import Findjobs from "./components/Findjobs";
import Applyjob from "./components/Applyjob";
import MyApplications from "./components/MyApplications";

function App() {
  return (
    <>
       <ToastContainer position="top-right" autoClose={2000}/>
    <Routes>
      <Route path="/" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/recruiter-dashboard" element={<RecruiterDashboard />} />
      <Route path="/jobseeker-dashboard" element={<SeekerDashboard />} />
      <Route path="/post_job" element={<PostJob />} />
      <Route path="/my_jobs" element={<Joblisting />} />
      <Route path="/edit_job/:job_id" element={<Editjob />} />
      <Route path="/applications" element={<Applications />} />
      <Route path="/findjobs" element={<Findjobs /> } />
     <Route path="/apply_job/:job_id" element={<Applyjob />} />
       <Route path="/my-applications" element={<MyApplications />} />
    </Routes>
    </>
  );
}

export default App;



// import React from "react";
// import Data from "./constants/data.json";

// import {
//   createColumnHelper,     
//   flexRender,
//   getCoreRowModel,
//   getFilteredRowModel,
//   getSortedRowModel,
//   useReactTable,
//   getPaginationRowModel,
// } from "@tanstack/react-table";

// import {
//   ArrowUpDown,
//   Mail,
//   Phone,
//   Search,
//   User,
//   ChevronsLeft,
//   ChevronLeft,
//   ChevronsRight,
//   ChevronRight,

// } from "lucide-react";

// import {
//   Table,
//   TableHeader,
//   TableHead,
//   TableBody,
//   TableRow,
//   TableCell,
// } from "@/components/ui/table";

// const columnHelper = createColumnHelper();

// const columns = [
//   columnHelper.accessor("id", {
//     cell: (info) => info.getValue(),
//     header: () => (
//       <span className="flex items-center">
//         <User className="mr-2" size={16} /> ID  <ArrowUpDown className="ml-2" size={14} />
//       </span>
//     ),
//     enableSorting: true,
//   }),

//   columnHelper.accessor("name", {
//     cell: (info) => info.getValue(),
//     header: () => (
//       <span className="flex items-center">
//         <User className="mr-2" size={16} /> Name  <ArrowUpDown className="ml-2" size={14} />
//       </span>
     
//     ),
//     enableSorting: true,
//   }),
//   columnHelper.accessor("email", {
//     id: "email",
//     cell: (info) => (
//       <span className="italic text-blue-600">{info.getValue()}</span>
//     ),
//     header: () => (
//       <span className="flex items-center">
//         <Mail className="mr-2" size={16} /> Email
//       </span>
//     ),
//     enableSorting: false,
//   }),
//   columnHelper.accessor("phone", {
//     header: () => (
//       <span className="flex items-center">
//         <Phone className="mr-2" size={16} /> Phone
//       </span>
//     ),
//     cell: (info) => info.getValue(),
//     enableSorting: false,
//   }),
// ];

// export default function App() {
//   const [data] = React.useState(() => [...Data]);
//   const [sorting, setSorting] = React.useState([]);
//   const [globalFilter, setGlobalFilter] = React.useState("");

//   const table = useReactTable({
//     data,
//     columns,
//     state: {
//       sorting,
//       globalFilter,
//     },
//     initialState: {
//       pagination: {
//         pageSize: 5,
//       },
//     },
   
//     getCoreRowModel: getCoreRowModel(),

//     onSortingChange: setSorting,
//     getSortedRowModel: getSortedRowModel(),

//     onGlobalFilterChange: setGlobalFilter,
//     getFilteredRowModel: getFilteredRowModel(),

//     getPaginationRowModel: getPaginationRowModel(),


//   });

//   // console.log(table.getRowModel());
//   // console.log(table.getHeaderGroups());
//   console.log(table.getState());

//   return (
//     <div className="flex flex-col min-h-screen max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
//       <div className="mb-4 relative">
//         <input
//           value={globalFilter ?? ""}
//           onChange={(e) => setGlobalFilter(e.target.value)}
//           placeholder="Search..."
//           className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
//         />
//         <Search
//           className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
//           size={20}
//         />
//       </div>

//       <div className="overflow-x-auto bg-white shadow-md rounded-lg">
//         <Table className="min-w-full divide-y divide-gray-200">
//           <TableHeader className="bg-gray-50">
//             {table.getHeaderGroups().map((headerGroup) => (
//               <TableRow key={headerGroup.id}>
//                 {headerGroup.headers.map((header) => (
//                   <TableHead
//                     key={header.id}
//                     className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                   >
//                     <div
//                     className = {
//                          header.column.getCanSort()
//                           ? "cursor-pointer select-none flex items-center"
//                           : ""
//                     }
//                         onClick = { header.column.getToggleSortingHandler()}
                      
//                     >
//                       {flexRender(
//                         header.column.columnDef.header,
//                         header.getContext()
//                       )}
                     
//                     </div>
//                   </TableHead>
//                 ))}
//               </TableRow>
//             ))}
//           </TableHeader>
//           <TableBody className="bg-white divide-y divide-gray-200">
//             {table.getRowModel().rows.map((row) => (
//               <TableRow key={row.id} className="hover:bg-gray-50">
//                 {row.getVisibleCells().map((cell) => (
//                   <TableCell
//                     key={cell.id}
//                     className="px-6 py-4 whitespace-nowrap text-sm text-gray-500"
//                   >
//                     {flexRender(cell.column.columnDef.cell, cell.getContext())}
//                   </TableCell>
//                 ))}
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </div>

//            <div className="flex flex-col sm:flex-row justify-between items-center mt-4 text-sm text-gray-700">
//         <div className="flex items-center mb-4 sm:mb-0">
//           <span className="mr-2">Items per page</span>
//           <select
//             className="border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 p-2"
//             value={table.getState().pagination.pageSize}
//             onChange={(e) => {
//               table.setPageSize(Number(e.target.value));
//             }}
//           >
//             {[5, 10, 20, 30].map((pageSize) => (
//               <option key={pageSize} value={pageSize}>
//                 {pageSize}
//               </option>
//             ))}
//           </select>
//         </div>

//         <div className="flex items-center space-x-2">
//           <button
//             className="p-2 rounded-md bg-gray-100 text-gray-600 hover:bg-gray-200 disabled:opacity-50"
//             onClick={() => table.setPageIndex(0)}
//             disabled={!table.getCanPreviousPage()}
//           >
//             <ChevronsLeft size={20} />
//           </button>

//           <button
//             className="p-2 rounded-md bg-gray-100 text-gray-600 hover:bg-gray-200 disabled:opacity-50"
//             onClick={() => table.previousPage()}
//             disabled={!table.getCanPreviousPage()}
//           >
//             <ChevronLeft size={20} />
//           </button>

//           <span className="flex items-center">
//             <input
//               min={1}
//               max={table.getPageCount()}
//               type="number"
//               value={table.getState().pagination.pageIndex + 1}
//               onChange={(e) => {
//                 const page = e.target.value ? Number(e.target.value) - 1 : 0;
//                 table.setPageIndex(page);
//               }}
//               className="w-16 p-2 rounded-md border border-gray-300 text-center"
//             />
//             <span className="ml-1">of {table.getPageCount()}</span>
//           </span>

//           <button
//             className="p-2 rounded-md bg-gray-100 text-gray-600 hover:bg-gray-200 disabled:opacity-50"
//             onClick={() => table.nextPage()}
//             disabled={!table.getCanNextPage()}
//           >
//             <ChevronRight size={20} />
//           </button>

//           <button
//             className="p-2 rounded-md bg-gray-100 text-gray-600 hover:bg-gray-200 disabled:opacity-50"
//             onClick={() => table.setPageIndex(table.getPageCount() - 1)}
//             disabled={!table.getCanNextPage()}
//           >
//             <ChevronsRight size={20} />
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// import React from "react";
// import { Table } from "antd";

// const JobTable = () => {
//   // 1️⃣ Table data (you can replace this later with API data)
//   const data = [
//     {
//       key: "1",
//       name: "John Doe",
//       title: "Frontend Developer",
//       description: "Builds and maintains user interfaces using React.",
//       location: "Lahore",
//       contract_question: "Are you open to remote work?",
//     },
//     {
//       key: "2",
//       name: "Jane Smith",
//       title: "Backend Developer",
//       description: "Develops server-side logic with Node.js and Express.",
//       location: "Karachi",
//       contract_question: "Can you work full-time?",
//     },
//   ];

//   // 2️⃣ Table columns (headings)
//   const columns = [
//     {
//       title: "Name",
//       dataIndex: "name",
//       key: "name",
//     },
//     {
//       title: "Title",
//       dataIndex: "title",
//       key: "title",
//     },
//     {
//       title: "Description",
//       dataIndex: "description",
//       key: "description",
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
//   ];

//   // 3️⃣ Return Ant Design table
//   return (
//     <div style={{ padding: "20px" }}>
//       <h2 style={{ marginBottom: "16px" }}>Job Listing</h2>
//       <Table columns={columns} dataSource={data} pagination={{ pageSize: 5 }} />
//     </div>
//   );
// };

// export default JobTable;

