import { useEffect, useState } from "react";
import "./Result.css";

function Result() {
  const [lostItems, setLostItems] = useState([]);
  const [foundItems, setFoundItems] = useState([]);

  useEffect(() => {
    setLostItems(JSON.parse(localStorage.getItem("lostItems")) || []);
    setFoundItems(JSON.parse(localStorage.getItem("foundItems")) || []);
  }, []);

  // MATCH FUNCTION
  const checkMatch = (lostItem) => {
    return foundItems.find(
      (found) =>
        found.item.toLowerCase() === lostItem.item.toLowerCase()
    );
  };

  return (
    <div className="result">
      <h2>Matching Results</h2>

      {lostItems.length === 0 ? (
        <p>No lost items submitted</p>
      ) : (
        lostItems.map((lost, index) => {
          const match = checkMatch(lost);

          return (
            <div key={index} className="card">
              <p><b>Item:</b> {lost.item}</p>
              <p><b>Location:</b> {lost.location}</p>
              <p><b>Identitymark:</b>{lost.Identitymark}</p>
              <p><b>Date:</b> {lost.date}</p>

              {match ? (
                <p className="matched">
                  ✅ MATCH FOUND (Found at {match.location})
                </p>
              ) : (
                <p className="not-matched">
                  ❌ NOT MATCHED
                </p>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}

export default Result;

