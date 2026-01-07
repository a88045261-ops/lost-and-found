import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import LostForm from "./components/LostForm";
import FoundForm from "./components/FoundForm";
import Match from "./components/Match";
import NotMatch from "./components/NotMatch";

import Result from "./components/Result";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} /> 
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/lost" element={<LostForm />} />
        <Route path="/found" element={<FoundForm />} />
        <Route path="/match" element={<Match />} />
        <Route path="/notmatch" element={<NotMatch />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
