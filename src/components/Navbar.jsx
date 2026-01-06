import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Campus Lost & Found</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link> 
        <Link to="Dashboard">Dashboard</Link>
        <Link to="/lost">Lost Item</Link>
        <Link to="/found">Found Item</Link>
        <Link to="/result">Result</Link>
      </div>
    </nav>
  );
}

export default Navbar;
