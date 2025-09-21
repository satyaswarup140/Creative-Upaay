// src/pages/Dashboard.jsx
import { useSelector } from "react-redux";
import { useState } from "react";
import TaskCard from "../components/TaskCard";

export default function Dashboard() {
  const tasks = useSelector((state) => state.tasks.tasks);
  const [filterStatus, setFilterStatus] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTasks = tasks.filter(
    (task) =>
      (filterStatus === "" || task.status === filterStatus) &&
      task.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="ml-72 mt-20 p-6 bg-gray-100 min-h-screen">
      {/* Filter + Search Section */}
      <div className="bg-white p-4 rounded-xl shadow-md flex flex-col md:flex-row gap-4 items-center mb-6">
        <select
          className="p-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="">All Tasks</option>
          <option value="Completed">Completed</option>
          <option value="Pending">Pending</option>
          <option value="Overdue">Overdue</option>
        </select>
        <input
          type="text"
          placeholder="Search by task title..."
          className="px-4 py-2 rounded-lg border border-gray-300 w-full md:w-1/2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Task Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => <TaskCard key={task.id} task={task} />)
        ) : (
          <div className="flex flex-col items-center justify-center col-span-full py-16">
            <p className="text-gray-500 mb-4">No tasks available.</p>
            <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg shadow hover:bg-indigo-700 transition">
              ➕ Add New Task
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
