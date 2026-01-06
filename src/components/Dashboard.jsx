import { useNavigate } from "react-router-dom";
import "./Dashbord.css"

function Dashboard() {
  const navigate = useNavigate();

  return (
    
    <div className="dashboard">
      <center>
      <h1>Dashboard</h1>
      <p>Select the form you want to register</p><br></br>

      <div className="dash-buttons">
        <button onClick={() => navigate("/lost")}>
          Register Lost Item
        </button><br></br>

        <button onClick={() => navigate("/found")}>
          Register Found Item
        </button>
      </div></center>
    </div>
  );
}

export default Dashboard;


