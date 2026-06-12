// import { useEffect, useState } from "react";
// import api from "../services/api";
// import Navbar from "../components/Navbar";
// import TaskTable from "../components/TaskTable";
// import SummaryCard from "../components/SummaryCard";

// function Dashboard() {

//   const [tasks, setTasks] = useState([]);
//   const [search, setSearch] = useState("");
//   const [filter, setFilter] = useState("All");

//   useEffect(() => {

//     fetchTasks();

//   }, []);

//   const fetchTasks = async () => {

//     const res = await api.get("/tasks");

//     setTasks(res.data);

//   };

//   const filteredTasks = tasks.filter(task => {

//     const matchesSearch =
//       task.title.toLowerCase().includes(search.toLowerCase()) ||
//       task.employee.toLowerCase().includes(search.toLowerCase());

//     const matchesFilter =
//       filter === "All" || task.status === filter;

//     return matchesSearch && matchesFilter;

//   });

//   const totalTasks = tasks.length;

//   const pendingTasks = tasks.filter(
//     task => task.status === "Pending"
//   ).length;

//   const completedTasks = tasks.filter(
//     task => task.status === "Completed"
//   ).length;

//   const highPriorityTasks = tasks.filter(
//     task => task.priority === "High"
//   ).length;

//   return (

//     <div>

//       <Navbar />

//       <h1>Dashboard</h1>

//       <h2>Total Tasks : {totalTasks}</h2>

//       <h2>Pending Tasks : {pendingTasks}</h2>

//       <h2>Completed Tasks : {completedTasks}</h2>

//       <h2>High Priority Tasks : {highPriorityTasks}</h2>

//       <br />

//       <input
//         placeholder="Search"
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//       />

//       <br /><br />

//       <select
//         value={filter}
//         onChange={(e) => setFilter(e.target.value)}
//       >

//         <option>All</option>
//         <option>Pending</option>
//         <option>In Progress</option>
//         <option>Completed</option>

//       </select>

//       <br /><br />

//       <TaskTable
//         tasks={filteredTasks}
//         fetchTasks={fetchTasks}
//       />

//     </div>

//   );

// }

// export default Dashboard;























import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import TaskTable from "../components/TaskTable";
import SummaryCard from "../components/SummaryCard";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await api.get("/tasks");
      setTasks(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.employee.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || task.status === filter;

    return matchesSearch && matchesFilter;
  });

  const totalTasks = tasks.length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const highPriorityTasks = tasks.filter(
    (task) => task.priority === "High"
  ).length;

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      <div className="container mx-auto p-6">

        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Dashboard
        </h1>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">

          <SummaryCard
            title="Total Tasks"
            value={totalTasks}
            color="bg-blue-600"
          />

          <SummaryCard
            title="Pending Tasks"
            value={pendingTasks}
            color="bg-yellow-500"
          />

          <SummaryCard
            title="Completed Tasks"
            value={completedTasks}
            color="bg-green-600"
          />

          <SummaryCard
            title="High Priority"
            value={highPriorityTasks}
            color="bg-red-500"
          />

        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">

          <input
            type="text"
            placeholder="🔍 Search by title or employee"
            className="w-full border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option>All</option>
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>

        </div>

        {/* Task Table */}
        <TaskTable
          tasks={filteredTasks}
          fetchTasks={fetchTasks}
        />

      </div>
    </div>
  );
}

export default Dashboard;