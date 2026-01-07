import { useState } from "react";
import "./LostForm.css";

function LostForm() {
  const [item, setItem] = useState("");
  const [location, setLocation] = useState("");
  const [identitymark, setIdentitymark] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const lostItems = JSON.parse(localStorage.getItem("lostItems")) || [];

    lostItems.push({
      item,
      location,
      identitymark,
      date,
    });

    localStorage.setItem("lostItems", JSON.stringify(lostItems));

    alert("Lost item submitted");

    setItem("");
    setLocation("");
    setIdentitymark("");
    setDate("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Lost Item</h2>

      <input
        type="text"
        placeholder="Item"
        value={item}
        onChange={(e) => setItem(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Identity Mark"
        value={identitymark}
        onChange={(e) => setIdentitymark(e.target.value)}
        required
      />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <button type="submit">Submit</button>
    </form>
  );
}

export default LostForm;   // ⭐ THIS LINE IS MUST
