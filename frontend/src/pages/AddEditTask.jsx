// import { useState, useEffect } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import api from "../services/api";

// function AddEditTask() {

//   const navigate = useNavigate();

//   const { id } = useParams();

//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [employee, setEmployee] = useState("");
//   const [priority, setPriority] = useState("Low");
//   const [status, setStatus] = useState("Pending");
//   const [dueDate, setDueDate] = useState("");

//   useEffect(() => {

//     if (id) {

//       loadTask();

//     }

//   }, []);

//   const loadTask = async () => {

//     const res = await api.get("/tasks");

//     const task = res.data.find(t => t.id == id);

//     if (task) {

//       setTitle(task.title);
//       setDescription(task.description);
//       setEmployee(task.employee);
//       setPriority(task.priority);
//       setStatus(task.status);
//       setDueDate(task.dueDate);

//     }

//   };

//   const handleSubmit = async () => {

//     const taskData = {
//       title,
//       description,
//       employee,
//       priority,
//       status,
//       dueDate
//     };

//     if (id) {

//       await api.put(`/tasks/${id}`, taskData);

//     } else {

//       await api.post("/tasks", taskData);

//     }

//     navigate("/dashboard");

//   };

//   return (

//     <div>

//       <h1>
//         {id ? "Edit Task" : "Add Task"}
//       </h1>

//       <input
//         value={title}
//         placeholder="Title"
//         onChange={(e) => setTitle(e.target.value)}
//       />

//       <br /><br />

//       <textarea
//         value={description}
//         placeholder="Description"
//         onChange={(e) => setDescription(e.target.value)}
//       />

//       <br /><br />

//       <input
//         value={employee}
//         placeholder="Employee"
//         onChange={(e) => setEmployee(e.target.value)}
//       />

//       <br /><br />

//       <select
//         value={priority}
//         onChange={(e) => setPriority(e.target.value)}
//       >

//         <option>Low</option>
//         <option>Medium</option>
//         <option>High</option>

//       </select>

//       <br /><br />

//       <select
//         value={status}
//         onChange={(e) => setStatus(e.target.value)}
//       >

//         <option>Pending</option>
//         <option>In Progress</option>
//         <option>Completed</option>

//       </select>

//       <br /><br />

//       <input
//         type="date"
//         value={dueDate}
//         onChange={(e) => setDueDate(e.target.value)}
//       />

//       <br /><br />

//       <button onClick={handleSubmit}>
//         Save
//       </button>

//     </div>

//   );

// }

// export default AddEditTask;



























import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function AddEditTask() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [employee, setEmployee] = useState("");
  const [priority, setPriority] = useState("Low");
  const [status, setStatus] = useState("Pending");
  const [dueDate, setDueDate] = useState("");

  useEffect(() => {
    if (id) {
      loadTask();
    }
  }, []);

  const loadTask = async () => {
    try {
      const res = await api.get("/tasks");

      const task = res.data.find((t) => t.id == id);

      if (task) {
        setTitle(task.title);
        setDescription(task.description);
        setEmployee(task.employee);
        setPriority(task.priority);
        setStatus(task.status);
        setDueDate(task.dueDate);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleSubmit = async () => {
    if (!title || !employee || !dueDate) {
      alert("Title, Employee and Due Date are required");
      return;
    }

    const taskData = {
      title,
      description,
      employee,
      priority,
      status,
      dueDate,
    };

    try {
      if (id) {
        await api.put(`/tasks/${id}`, taskData);
        alert("Task Updated Successfully");
      } else {
        await api.post("/tasks", taskData);
        alert("Task Added Successfully");
      }

      navigate("/dashboard");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen p-6">

      <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-xl p-8">

        <button
          onClick={() => navigate("/dashboard")}
          className="text-blue-600 font-medium mb-6 hover:text-blue-800"
        >
          ← Back to Dashboard
        </button>

        <h1 className="text-3xl font-bold mb-8 text-gray-800">

          {id ? "Update Task" : "Add New Task"}

        </h1>

        <div className="space-y-5">

          <input
            type="text"
            placeholder="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border p-3 rounded-lg"
          />

          <textarea
            placeholder="Description"
            value={description}
            rows="4"
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="text"
            placeholder="Assigned Employee"
            value={employee}
            onChange={(e) => setEmployee(e.target.value)}
            className="w-full border p-3 rounded-lg"
          />

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="w-full border p-3 rounded-lg"
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full border p-3 rounded-lg"
          >
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>

          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="w-full border p-3 rounded-lg"
          />

          <button
            onClick={handleSubmit}
            className={`w-full text-white py-3 rounded-lg font-semibold ${
              id
                ? "bg-blue-600 hover:bg-blue-700"
                : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {id ? "Update Task" : "Save Task"}
          </button>

        </div>

      </div>

    </div>
  );
}

export default AddEditTask;