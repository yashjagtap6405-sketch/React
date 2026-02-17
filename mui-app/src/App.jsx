import { BrowserRouter, Routes, Route } from "react-router-dom";
import DrawerAppBar from "./Components/DrawerAppBar";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Covidapi from "./Pages/Covidapi";
import Test from "./Pages/test";
import StudentAPI from "./Pages/StudentAPI";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DrawerAppBar />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/test" element={<Test />} />
          <Route path="/Covidapi" element={<Covidapi />} />
          <Route path="/StudentAPI" element={<StudentAPI />} />
          
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
