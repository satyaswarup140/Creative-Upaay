// src/components/Navbar.jsx
import { FaBell, FaUserCircle } from "react-icons/fa";

export default function Navbar() {
  return (
    <div className="flex justify-between items-center bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white px-6 py-4 shadow-lg sticky top-0 z-50 rounded-b-xl">
      {/* Logo / Title */}
      <h2 className="text-2xl font-bold">Creative Upaay Dashboard</h2>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        <input
          type="text"
          placeholder="Search tasks..."
          className="px-4 py-2 rounded-full border-0 focus:outline-none focus:ring-2 focus:ring-white text-gray-800 w-64"
        />
        <FaBell className="text-xl cursor-pointer hover:text-yellow-300 transition" />
        <FaUserCircle className="text-3xl cursor-pointer hover:text-yellow-300 transition" />
      </div>
    </div>
  );
}

