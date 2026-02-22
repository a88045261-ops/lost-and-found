import { useEffect, useState } from "react";
import "./Result.css";

function Result() {
  const [lostItems, setLostItems] = useState([]);
  const [foundItems, setFoundItems] = useState([]);

  useEffect(() => {
    setLostItems(JSON.parse(localStorage.getItem("lostItems")) || []);
    setFoundItems(JSON.parse(localStorage.getItem("foundItems")) || []);
  }, []);

  // 🔍 MATCH LOGIC (3 FIELDS)
  const findMatch = (lost) => {
    return foundItems.find(
      (found) =>
        found.item?.toLowerCase() === lost.item?.toLowerCase() &&
        found.location?.toLowerCase() === lost.location?.toLowerCase() &&
        found.colour?.toLowerCase() ===lost.colour?.toLowerCase()&&
        found.brand?.toLowerCase() === lost.brand?.toLowerCase() &&
        found.UniqueIdentity?.toLowerCase() === lost.UniqueIdentity?.toLowerCase() 
        
    );
  };

  return (
    <div className="result">
      <h2>Matching Result</h2>

      {lostItems.map((lost, index) => {
        const match = findMatch(lost);

        return (
          <div key={index} className="card">
            <p><b>Item:</b> {lost.item}</p>
            <p><b>Location:</b> {lost.location}</p>
            <p><b>colour:</b> {lost.colour}</p>
            <p><b>brand:</b> {lost.brand}</p>
            <p><b>UniqueIdentity :</b> {lost.UniqueIdentity}</p>
            <p><b>Date:</b> {lost.date}</p>
            

            {match ? (
              <p className="matched">✅ MATCH FOUND</p>
            ) : (
              <p className="not-matched">❌ NOT MATCHED</p>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default Result;
