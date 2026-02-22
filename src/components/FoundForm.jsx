import { useState } from "react";
import "./FoundForm.css";

function FoundForm() {
  const [item, setItem] = useState("");
  const [location, setLocation] = useState("");
  const[colour,setcolour]=useState("");
  const[brand, setbrand]=useState("");
  const[UniqueIdentity,setUniqueIdentity]=useState("");
  const [date, setDate] = useState("");
  const [image, setImage] = useState(null);
  const [ time, setTime] = useState("");


  const handleSubmit = (e) => { 
    e.preventDefault();
  

    const foundItems = JSON.parse(localStorage.getItem("foundItems")) || [];

    foundItems.push({ item, location, colour, brand, UniqueIdentity , date, image, time });

    localStorage.setItem("foundItems", JSON.stringify(foundItems));

    alert("Found item submitted successfully");

    setItem("");
    setLocation("");
    setcolour("");
    setbrand("");
    setUniqueIdentity("");
    setDate("");
    setImage("");
    setTime("");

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
        placeholder="colour"
        value={colour}
        onChange={(e) => setcolour(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="brand"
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
        required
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
        required
      />


      <button type="submit">Submit</button>
      

    </form>
  );
}

export default FoundForm;
