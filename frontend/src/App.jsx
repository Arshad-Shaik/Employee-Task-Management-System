import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddEditTask from "./pages/AddEditTask";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/task/new" element={<AddEditTask />} />

        <Route path="/task/edit/:id" element={<AddEditTask />} />

      </Routes>

    </BrowserRouter>

  );

}

export default App;