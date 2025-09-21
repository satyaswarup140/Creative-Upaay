// FilterBar.jsx
const FilterBar = ({ filterStatus, setFilterStatus }) => {
  return (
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
  />
</div>
  );
};

export default FilterBar;
