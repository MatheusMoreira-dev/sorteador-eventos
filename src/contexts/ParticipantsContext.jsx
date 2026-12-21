import { createContext, useState } from "react";

export const ParticipantsContext = createContext(null);

export function ParticipantsProvider({ children }) {
  const [participants, setParticipants] = useState([]);
  const [winners, setWinners] = useState([]);
  const [awards, setAwards] = useState([]);

  const [participantsDraft, setParticipantsDraft] = useState("");
  const [awardsDraft, setAwardsDraft] = useState("");

  function updateParticipants(names) {
    setParticipants(
      names.map((name) => ({
        name,
        isWinner: false,
      })),
    );
  }

  function saveSettings() {
    const names = participantsDraft
      .split(/\r?\n/)
      .map((name) => name.trim())
      .filter(Boolean);

    const awardNames = awardsDraft
      .split(/\r?\n/)
      .map((name) => name.trim())
      .filter(Boolean);

    setParticipants(
      names.map((name) => ({
        name,
        isWinner: false,
      })),
    );

    setAwards(
      awardNames.map((name) => ({
        name,
      })),
    );
  }

  return (
    <ParticipantsContext.Provider
      value={{
        participants,
        setParticipants,
        updateParticipants,

        winners,
        setWinners,

        awards,
        setAwards,

        participantsDraft,
        setParticipantsDraft,

        awardsDraft,
        setAwardsDraft,

        saveSettings,
      }}
    >
      {children}
    </ParticipantsContext.Provider>
  );
}
