// import { Link } from "react-router-dom";

// function Navbar() {
//   return (
//     <div className="bg-blue-600 text-white p-4 flex gap-6">

//       <Link to="/dashboard">
//         Dashboard
//       </Link>

//       <Link to="/task/new">
//         Add Task
//       </Link>

//       <Link to="/">
//         Logout
//       </Link>

//     </div>
//   );
// }

// export default Navbar;














import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 shadow-lg">

      <div className="container mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center">

        <h1 className="text-white text-2xl font-bold mb-3 md:mb-0">
          Employee Task Management System
        </h1>

        <div className="flex gap-6 text-white font-medium">

          <Link
            to="/dashboard"
            className="hover:text-yellow-300 transition"
          >
            Dashboard
          </Link>

          <Link
            to="/task/new"
            className="hover:text-yellow-300 transition"
          >
            Add Task
          </Link>

          <Link
            to="/"
            className="hover:text-red-300 transition"
          >
            Logout
          </Link>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;



















