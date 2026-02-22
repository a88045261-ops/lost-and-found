import { useLocation } from "react-router-dom";

function Match() {
  const { state } = useLocation();

  return (
    <div className="result">
      <h2>✅ MATCH FOUND</h2>

      <p><b>Lost Item:</b> {state.lost.item}</p>
      <p><b>Found Location:</b> {state.match.location}</p>
      <p><b> Found Color:</b> {state.match.Color}</p>
      <p> <b> Found Brand:</b> {state.match.brand}</p>
      <p><b>Found Identitymark:</b> {state.match.Identitymark}</p>
      <p><b>Date:</b> {state.match.date}</p>
      <p><b>Image:</b> {state.match.image}</p>
    </div>
  );
}

export default Match;
