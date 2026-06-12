// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../services/api";

// function Login() {

//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleLogin = async () => {

//     if (!email.includes("@")) {

//       alert("Enter valid email");

//       return;

//     }

//     if (!password) {

//       alert("Password required");

//       return;

//     }

//     try {

//       await api.post("/login", {
//         email,
//         password
//       });

//       navigate("/dashboard");

//     }

//     catch {

//       alert("Invalid credentials");

//     }

//   };

//   return (

//     <div>

//       <h1>Login</h1>

//       <input
//         placeholder="Email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//       />

//       <br /><br />

//       <input
//         type="password"
//         placeholder="Password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//       />

//       <br /><br />

//       <button onClick={handleLogin}>
//         Login
//       </button>

//     </div>

//   );

// }

// export default Login;


























import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email.includes("@")) {
      alert("Please enter a valid email");
      return;
    }

    if (!password) {
      alert("Password is required");
      return;
    }

    try {
      await api.post("/login", {
        email,
        password,
      });

      navigate("/dashboard");
    } catch (error) {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen flex justify-center items-center">

      <div className="bg-white shadow-xl rounded-xl p-10 w-full max-w-md">

        <h1 className="text-3xl font-bold text-center text-blue-600 mb-2">
          Employee Task Manager
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Login to continue
        </p>

        <div className="space-y-5">

          <input
            type="email"
            placeholder="Enter Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={handleLogin}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
          >
            Login
          </button>

        </div>

        <div className="mt-8 text-center text-sm text-gray-500">

          <p>Email : admin@test.com</p>

          <p>Password : Admin@123</p>

        </div>

      </div>

    </div>
  );
}

export default Login;