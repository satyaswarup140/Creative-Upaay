
// src/components/TaskCard.jsx
export default function TaskCard({ task }) {
  const statusColors = {
    Completed: "bg-green-100 text-green-700",
    Pending: "bg-yellow-100 text-yellow-700",
    Overdue: "bg-red-100 text-red-700",
  };

  return (
    <div className="bg-gradient-to-tr from-white via-gray-50 to-white p-5 rounded-2xl shadow-md hover:shadow-2xl transition duration-300 border-l-4 border-indigo-500">
      <h3 className="font-bold text-lg mb-2">{task.title}</h3>
      <p className="text-gray-500 mb-3">{task.description}</p>
      <div className="flex justify-between items-center">
        <span
          className={`px-3 py-1 rounded-full text-sm font-semibold ${
            statusColors[task.status] || "bg-gray-200 text-gray-700"
          }`}
        >
          {task.status}
        </span>
        <small className="text-gray-400">{task.dueDate}</small>
      </div>
    </div>
  );
}
