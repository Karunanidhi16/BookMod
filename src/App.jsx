import { Routes, Route } from "react-router-dom";
import Login from "./components/Login";  
import Dashboard from "./components/dashboard"; 
import Signup from "./components/Signup"; 

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/Signup" element={<Signup />} />
    </Routes>
  );
}
