import { useState } from "react";
import "./LostForm.css";

function LostForm() {
  const [item, setItem] = useState("");
  const [location, setLocation] = useState("");
  const [colour, setcolour] = useState("");
  const[brand, setbrand]=useState("");
  const[UniqueIdentity,setUniqueIdentity]=useState("");
  const [date, setDate] = useState("");
  const [image, setImage] = useState(null);
  const [time, settime] = useState("");


  const handleSubmit = (e) => {
    e.preventDefault();

    const lostItems = JSON.parse(localStorage.getItem("lostItems")) || [];

    lostItems.push({
      item,
      location,
      colour,
      brand,
      UniqueIdentity,
      date,
      image,
      time
    });

    localStorage.setItem("lostItems", JSON.stringify(lostItems));

    alert("Lost item submitted");

    setItem("");
    setLocation("");
    setcolour("");
    setbrand("");
    setUniqueIdentity("");
    setDate("");
    setImage("");
    settime("");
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
        placeholder="colour"
        value={colour}
        onChange={(e) => setcolour(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Brand"
        value={brand}
        onChange={(e) => setbrand(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="UniqueIdentity"
        value={UniqueIdentity}
        onChange={(e) => setUniqueIdentity(e.target.value)}
        required
      />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <input
       type="file"
       accept="image/*"
       onChange={(e) => setImage(e.target.files[0])}
       required
      />

      <input
        type="time"
        value={time}
        onChange={(e) => settime(e.target.value)}
      />


      <button type="submit">Submit</button>
    </form>
  );
}

export default LostForm;   // ⭐ THIS LINE IS MUST
