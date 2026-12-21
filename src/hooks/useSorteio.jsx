import { useState } from "react";

import { useParticipants } from "@/hooks/useParticipants";
import { sortear } from "@/services/sorteioService";

export function useSorteio(title) {
  const { participants, setParticipants, awards, winners, setWinners } =
    useParticipants();

  const [error, setError] = useState("");

  const currentAward = awards[winners.length];
  const drawTitle = currentAward?.name || title;

  // Agora depende apenas da existência de participantes
  const canDraw = participants.length > 0;

  function handleDraw() {
    setError("");

    if (!participants.length) {
      setError("Não existem mais participantes disponíveis.");
      return;
    }

    try {
      const { ganhador, indice } = sortear(participants);

      setWinners((prev) => [
        ...prev,
        {
          name: ganhador.name,
          award: currentAward || null,
        },
      ]);

      setParticipants((prev) => prev.filter((_, index) => index !== indice));
    } catch (error) {
      setError(error.message);
    }
  }

  return {
    participants,
    winners,
    drawTitle,
    canDraw,
    error,
    handleDraw,
  };
}
