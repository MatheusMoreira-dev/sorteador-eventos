import { useState } from "react";
import "./App.css";
import Sorteio from "./pages/Sorteio";

function App() {
  const [participants, setParticipants] = useState([
    { name: "Matheus Moreira Marcelino", isWinner: true },
    { name: "Matheus Moreira Marcelino", isWinner: true },
    { name: "Matheus Moreira Marcelino", isWinner: false },
    { name: "Matheus Moreira Marcelino", isWinner: false },
  ]);
  const [awards, setAwards] = useState([]);

  return (
    <div className="h-dvh bg-[url('/bg_img.png')] bg-cover bg-center bg-no-repeat">
      <Sorteio
        title={"Sorteio teste"}
        participants={participants}
        awards={awards}
      />
    </div>
  );
}

export default App;
