import Participants from "@/components/sorteio/Participants";
import Winners from "@/components/sorteio/Winners";

import { Button } from "@/components/ui/button";

import { useSorteio } from "@/hooks/useSorteio";

export default function Sorteio({ title }) {
  const { participants, winners, drawTitle, canDraw, error, handleDraw } =
    useSorteio(title);

  return (
    <main className="h-full max-w-6xl mx-auto flex flex-col gap-6 px-6 py-8 min-h-0">
      <h1 className="font-bold text-5xl text-white text-center text-shadow-xs text-shadow-black/40">
        {drawTitle}
      </h1>

      <Button
        size="lg"
        className="w-32 mx-auto shrink-0"
        onClick={handleDraw}
        disabled={!canDraw}
      >
        Sortear
      </Button>

      {error && <p className="text-sm text-center text-red-500">{error}</p>}

      <div className="flex flex-col gap-4 rounded-lg flex-1 min-h-0 shadow-lg border border-white/20 p-6 backdrop-blur-sm bg-white/10">
        <Participants list={participants} />
      </div>

      <div className="flex rounded-lg shrink-0 shadow-lg border border-white/20 p-6 backdrop-blur-sm bg-white/10">
        <Winners list={winners} />
      </div>
    </main>
  );
}
