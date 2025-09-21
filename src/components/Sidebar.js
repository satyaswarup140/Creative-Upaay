// Sidebar.jsx
import { FaTasks, FaChartLine, FaCog, FaHome } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  const links = [
    { name: 'Dashboard', icon: <FaHome />, path: '/' },
    { name: 'Tasks', icon: <FaTasks />, path: '/tasks' },
    { name: 'Analytics', icon: <FaChartLine />, path: '/analytics' },
    { name: 'Settings', icon: <FaCog />, path: '/settings' },
  ];

  return (
    <div className="w-64 h-screen bg-gradient-to-b from-blue-600 to-indigo-700 text-white flex flex-col p-5 shadow-lg">
      <h1 className="text-2xl font-bold mb-10 text-center">Creative Upaay</h1>
      {links.map(link => (
        <NavLink
          key={link.name}
          to={link.path}
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 mb-2 rounded-lg hover:bg-white hover:text-indigo-700 transition duration-300 ${
              isActive ? 'bg-white text-indigo-700' : ''
            }`
          }
        >
          {link.icon} <span>{link.name}</span>
        </NavLink>
      ))}
    </div>
  );
};

export default Sidebar;
