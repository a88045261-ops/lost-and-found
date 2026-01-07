import { useState } from "react";
import "./FoundForm.css";

function FoundForm() {
  const [item, setItem] = useState("");
  const [location, setLocation] = useState("");
  const[Identitymark,setIdentitymark]=useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => { 
    e.preventDefault();

    const foundItems = JSON.parse(localStorage.getItem("foundItems")) || [];

    foundItems.push({ item, location, Identitymark, date });

    localStorage.setItem("foundItems", JSON.stringify(foundItems));

    alert("Found item submitted successfully");

    setItem("");
    setLocation("");
    setIdentitymark("");
    setDate("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Found Item Registration</h2>

      <input
        type="text"
        placeholder="Item Name"
        value={item}
        onChange={(e) => setItem(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Location Found"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Identitymark"
        value={Identitymark}
        onChange={(e) => setIdentitymark(e.target.value)}
        required
      />
    

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
      />

      <button type="submit">Submit</button>
    </form>
  );
}

export default FoundForm;
