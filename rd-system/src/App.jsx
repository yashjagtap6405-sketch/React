import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Pages/login";
import Registration from "./Pages/registeration";
import Dashboard from "./Pages/Dashboard";



export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Registration />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}