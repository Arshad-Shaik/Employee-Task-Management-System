// import { Link } from "react-router-dom";
// import api from "../services/api";

// function TaskTable({ tasks, fetchTasks }) {

//   const handleDelete = async (id) => {

//     if (window.confirm("Delete task?")) {

//       await api.delete(`/tasks/${id}`);

//       fetchTasks();

//     }

//   };

//   return (

//     <table border="1" cellPadding="10">

//       <thead>

//         <tr>
//           <th>Title</th>
//           <th>Employee</th>
//           <th>Priority</th>
//           <th>Status</th>
//           <th>Due Date</th>
//           <th>Actions</th>
//         </tr>

//       </thead>

//       <tbody>

//         {tasks.map(task => (

//           <tr key={task.id}>

//             <td>{task.title}</td>

//             <td>{task.employee}</td>

//             <td>{task.priority}</td>

//             <td>{task.status}</td>

//             <td>{task.dueDate}</td>

//             <td>

//               <Link to={`/task/edit/${task.id}`}>
//                 Edit
//               </Link>

//               {" | "}

//               <button onClick={() => handleDelete(task.id)}>
//                 Delete
//               </button>

//             </td>

//           </tr>

//         ))}

//       </tbody>

//     </table>

//   );

// }

// export default TaskTable;
















import { Link } from "react-router-dom";
import api from "../services/api";

function TaskTable({ tasks, fetchTasks }) {

  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    try {

      await api.delete(`/tasks/${id}`);

      alert("Task deleted successfully");

      fetchTasks();

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <div className="bg-white rounded-xl shadow-lg overflow-x-auto">

      <table className="w-full text-left">

        <thead className="bg-blue-600 text-white">

          <tr>

            <th className="p-4">Title</th>

            <th className="p-4">Employee</th>

            <th className="p-4">Priority</th>

            <th className="p-4">Status</th>

            <th className="p-4">Due Date</th>

            <th className="p-4 text-center">Actions</th>

          </tr>

        </thead>

        <tbody>

          {tasks.map((task) => (

            <tr
              key={task.id}
              className="border-b hover:bg-gray-100 transition"
            >

              <td className="p-4 font-medium">
                {task.title}
              </td>

              <td className="p-4">
                {task.employee}
              </td>

              <td className="p-4">

                <span
                  className={`px-3 py-1 rounded-full text-white text-sm
                  ${
                    task.priority === "High"
                      ? "bg-red-500"
                      : task.priority === "Medium"
                      ? "bg-yellow-500"
                      : "bg-green-500"
                  }`}
                >
                  {task.priority}
                </span>

              </td>

              <td className="p-4">

                <span
                  className={`px-3 py-1 rounded-full text-white text-sm
                  ${
                    task.status === "Completed"
                      ? "bg-green-600"
                      : task.status === "In Progress"
                      ? "bg-blue-500"
                      : "bg-yellow-500"
                  }`}
                >
                  {task.status}
                </span>

              </td>

              <td className="p-4">
                {task.dueDate}
              </td>

              <td className="p-4">

                <div className="flex justify-center gap-3">

                  <Link
                    to={`/task/edit/${task.id}`}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    Update
                  </Link>

                  <button
                    onClick={() => handleDelete(task.id)}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
                  >
                    Delete
                  </button>

                </div>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}

export default TaskTable;