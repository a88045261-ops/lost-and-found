import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">Campus Lost & Found</h2>

      <div className="nav-links">
        {/* ❌ Removed only these two */}
        {/*
        <Link to="/lost">Lost Item</Link>
        <Link to="/found">Found Item</Link>
        */}

        {/* ✅ Everything else stays */}
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/result">Result</Link>
      </div>
    </nav>
  );
}

export default Navbar;
