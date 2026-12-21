import { useParticipants } from "@/hooks/useParticipants";

import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function AwardSettings() {
  const { awardsDraft, setAwardsDraft, setAwards } = useParticipants();

  const total = awardsDraft.split(/\r?\n/).filter((name) => name.trim()).length;

  return (
    <div>
      <p className="my-1 text-foreground text-sm">Total de prêmios: {total}</p>

      <div className="bg-muted/20 flex flex-col gap-4 h-80 p-6 rounded-2xl border-2 border-dashed">
        <div className="min-h-0 flex-1 flex flex-col gap-2">
          <p className="text-muted-foreground text-xs">
            Coloque o nome dos prêmios um embaixo do outro.
          </p>

          <Textarea
            value={awardsDraft}
            onChange={(e) => setAwardsDraft(e.target.value)}
            placeholder="Digite os prêmios..."
            className="flex-1 scrollbar-thin scrollbar-thumb-accent-foreground"
          />
        </div>

        <div className="bg-primary/10 text-primary rounded-lg p-3 text-xs">
          <strong>Atenção:</strong> A ordem dos prêmios colocados na lista será
          a mesma ordem da premiação durante o sorteio.
        </div>
      </div>
    </div>
  );
}
