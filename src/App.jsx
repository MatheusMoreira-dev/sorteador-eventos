import { useState } from "react";
import "./App.css";
import Sorteio from "./pages/Sorteio";
import { Button } from "./components/ui/button";
import { FaGear } from "react-icons/fa6";

function App() {
  const [participants, setParticipants] = useState([
    { name: "Matheus Moreira Marcelino", isWinner: true },
    { name: "Matheus Moreira Marcelino", isWinner: true },
    { name: "Matheus Moreira Marcelino", isWinner: false },
    { name: "Matheus Moreira Marcelino", isWinner: false },
    { name: "Matheus Moreira Marcelino", isWinner: false },
    { name: "Matheus Moreira Marcelino", isWinner: false },
    { name: "Matheus Moreira Marcelino", isWinner: false },
    { name: "Matheus Moreira Marcelino", isWinner: false },
    { name: "Matheus Moreira Marcelino", isWinner: false },
    { name: "Matheus Moreira Marcelino", isWinner: false },
    { name: "Matheus Moreira Marcelino", isWinner: false },
    { name: "Matheus Moreira Marcelino", isWinner: false },
    { name: "Matheus Moreira Marcelino", isWinner: false },
    { name: "Matheus Moreira Marcelino", isWinner: false },
    { name: "Matheus Moreira Marcelino", isWinner: false },
    { name: "Matheus Moreira Marcelino", isWinner: false },
    { name: "Matheus Moreira Marcelino", isWinner: false },
  ]);

  const [winners, setWinners] = useState([
    { name: "Matheus Moreira", award: { name: "botijão de gás" } },
    { name: "Matheus Moreira", award: { name: "botijão de gás" } },
    { name: "Matheus Moreira", award: { name: "botijão de gás" } },
    { name: "Matheus Moreira", award: { name: "botijão de gás" } },
    { name: "Matheus Moreira", award: { name: "botijão de gás" } },
    { name: "Matheus Moreira", award: { name: "botijão de gás" } },
    { name: "Matheus Moreira", award: { name: "botijão de gás" } },
    { name: "Matheus Moreira", award: { name: "botijão de gás" } },
  ]);

  return (
    <div className="h-dvh overflow-hidden bg-[url('/bg_img.png')] bg-cover bg-center bg-no-repeat">
      <Button variant="icon" className="absolute top-4 right-4">
        <FaGear className="text-black/50" />
      </Button>

      <Sorteio title="Prêmio" participants={participants} winners={winners} />
    </div>
  );
}

export default App;
