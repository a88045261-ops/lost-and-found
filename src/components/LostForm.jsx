import { useState } from "react";
import "./LostForm.css";

function LostForm() {
  const [item, setItem] = useState("");
  const [location, setLocation] = useState("");
  const[Identitymark,setIdentitymark]=useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const lostItems = JSON.parse(localStorage.getItem("lostItems")) || [];

    lostItems.push({ item, location, date });

    localStorage.setItem("lostItems", JSON.stringify(lostItems));

    alert("Lost item submitted successfully");

    setItem("");
    setLocation("");
    setDate("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Lost Item Registration</h2>

      <input
        type="text"
        placeholder="Item Name"
        value={item}
        onChange={(e) => setItem(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Location Lost"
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

export default LostForm;
