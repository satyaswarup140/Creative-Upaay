// NotFound.jsx
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 to-gray-200">
      <h1 className="text-8xl font-extrabold text-gray-800 drop-shadow-lg animate-bounce">
        404
      </h1>
      <p className="text-lg text-gray-600 mt-2 mb-6">
        Oops! The page you’re looking for doesn’t exist.
      </p>
      <Link
        to="/"
        className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md hover:shadow-xl hover:bg-blue-700 transition-all duration-300 ease-in-out"
      >
        ⬅ Go Back Home
      </Link>
    </div>
  );
};

export default NotFound;
