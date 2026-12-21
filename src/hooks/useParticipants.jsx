import { useContext } from "react";
import { ParticipantsContext } from "@/contexts/ParticipantsContext";

export function useParticipants() {
  const context = useContext(ParticipantsContext);

  if (!context)
    throw new Error(
      "useParticipants deve ser utilizado dentro do ParticipantsProvider",
    );

  return context;
}
