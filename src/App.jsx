import { useState } from "react";
import "./App.css";
import Sorteio from "./pages/Sorteio";

function App() {
  const [participants, setParticipants] = useState([
    { name: "Matheus Moreira Marcelino", isWinner: true },
    { name: "Matheus Moreira Marcelino", isWinner: true },
    { name: "Matheus Moreira Marcelino", isWinner: false },
    { name: "Matheus Moreira Marcelino", isWinner: false },
    { name: "Matheus Moreira Marcelino", isWinner: true },
    { name: "Matheus Moreira Marcelino", isWinner: false },
    { name: "Matheus Moreira Marcelino", isWinner: false },
    { name: "Matheus Moreira Marcelino", isWinner: false },
  ]);
  const [awards, setAwards] = useState([]);

  return (
    <div className="mx-auto max-w-6xl">
      <Sorteio
        title={"Sorteio teste"}
        participants={participants}
        awards={awards}
      />
    </div>
  );
}

export default App;
