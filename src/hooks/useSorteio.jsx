import { useState } from "react";
import { useParticipants } from "@/hooks/useParticipants";
import { sortear } from "@/services/sorteioService";

export function useSorteio(title) {
  const {
    participants,
    setParticipants,
    awards,
    setAwards,
    winners,
    setWinners,
    participantsDraft,
    setParticipantsDraft,
    awardsDraft,
    setAwardsDraft,
  } = useParticipants();

  const [pendingDraw, setPendingDraw] = useState(null);
  const [error, setError] = useState("");

  // O próximo prêmio sempre será o primeiro da lista.
  const currentAward = awards[0];
  const drawTitle = currentAward?.name || title;

  // Inicia um sorteio provisório.
  function startDraw() {
    setError("");

    if (!participants.length) {
      setError("Não existem mais participantes disponíveis.");
      return false;
    }

    try {
      const result = sortear(participants);

      setPendingDraw({
        ...result,
        award: currentAward || null,
      });

      return true;
    } catch (error) {
      setError(error.message || "Não foi possível realizar o sorteio.");
      return false;
    }
  }

  // Realiza um novo sorteio, excluindo o ganhador provisório.
  function repeatDraw() {
    setError("");

    if (!pendingDraw) return false;

    const availableParticipants = participants
      .map((participant, index) => ({
        participant,
        index,
      }))
      .filter(({ index }) => index !== pendingDraw.indice);

    if (!availableParticipants.length) {
      setError("Não há outro participante disponível para repetir o sorteio.");
      return false;
    }

    try {
      const result = sortear(
        availableParticipants.map(({ participant }) => participant),
      );

      setPendingDraw({
        ganhador: result.ganhador,
        indice: availableParticipants[result.indice].index,
        award: currentAward || null,
      });

      return true;
    } catch (error) {
      setError(error.message || "Não foi possível repetir o sorteio.");
      return false;
    }
  }

  // Remove a primeira ocorrência de um nome do campo de texto.
  function removeFirstDraftOccurrence(draft, name) {
    const lines = draft.split(/\r?\n/);

    const index = lines.findIndex((line) => line.trim() === name);

    if (index !== -1) {
      lines.splice(index, 1);
    }

    return lines.join("\n");
  }

  // Confirma o resultado e atualiza todas as listas.
  function confirmDraw() {
    if (!pendingDraw) return;

    const { ganhador, indice, award } = pendingDraw;

    // Adiciona o ganhador ao histórico.
    setWinners((prev) => [
      ...prev,
      {
        name: ganhador.name,
        award,
      },
    ]);

    // Remove o participante da lista disponível.
    setParticipants((prev) => prev.filter((_, index) => index !== indice));

    // Remove o participante também das configurações.
    setParticipantsDraft((prev) =>
      removeFirstDraftOccurrence(prev, ganhador.name),
    );

    // Remove o prêmio entregue da lista disponível.
    if (award) {
      setAwards((prev) => prev.slice(1));

      // Remove o prêmio também das configurações.
      setAwardsDraft((prev) => removeFirstDraftOccurrence(prev, award.name));
    }

    // Limpa o resultado provisório.
    setPendingDraw(null);
    setError("");
  }

  return {
    participants,
    awards,
    winners,
    drawTitle,
    pendingDraw,
    error,
    startDraw,
    repeatDraw,
    confirmDraw,
  };
}
