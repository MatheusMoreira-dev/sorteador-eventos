import { useEffect, useState } from "react";

import Participants from "@/components/sorteio/Participants";
import Winners from "@/components/sorteio/Winners";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { useSorteio } from "@/hooks/useSorteio";

import { Gift, RotateCcw, Trophy } from "lucide-react";
import ChristmasAnimation from "@/components/ChristmasAnimation";

export default function Sorteio({ title }) {
  const {
    participants,
    winners,
    drawTitle,
    pendingDraw,
    error,
    startDraw,
    repeatDraw,
    confirmDraw,
  } = useSorteio(title);

  const [countdown, setCountdown] = useState(3);
  const [isCounting, setIsCounting] = useState(false);
  const [showResult, setShowResult] = useState(false);

  // Controla a contagem regressiva.
  useEffect(() => {
    if (!isCounting) return;

    if (countdown === 0) {
      setIsCounting(false);
      setShowResult(true);
      return;
    }

    const timeout = setTimeout(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timeout);
  }, [isCounting, countdown]);

  function beginCountdown() {
    setCountdown(3);
    setShowResult(false);
    setIsCounting(true);
  }

  function handleStartDraw() {
    if (startDraw()) {
      beginCountdown();
    }
  }

  function handleRepeat() {
    if (repeatDraw()) {
      beginCountdown();
    }
  }

  function handleConfirm() {
    confirmDraw();
    setShowResult(false);
  }

  return (
    <main className="z-40 relative h-full max-w-6xl mx-auto flex flex-col gap-6 px-6 py-8 min-h-0">
      <h1 className="font-bold text-5xl text-white text-center text-shadow-xs text-shadow-black/40">
        {drawTitle}
      </h1>

      <Button
        size="lg"
        className="w-36 mx-auto shrink-0"
        onClick={handleStartDraw}
        disabled={!participants.length || isCounting || showResult}
      >
        Sortear
      </Button>

      {error && <p className="text-sm text-center text-red-400">{error}</p>}

      <div className="flex flex-col gap-4 rounded-lg flex-1 min-h-0 shadow-lg border border-white/20 p-6 backdrop-blur-sm bg-white/10">
        <Participants list={participants} />
      </div>

      <div className="flex rounded-lg shrink-0 shadow-lg border border-white/20 p-6 backdrop-blur-sm bg-white/10">
        <Winners list={winners} />
      </div>

      {/* Overlay de contagem regressiva */}
      {isCounting && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/80 backdrop-blur-md">
          <span
            key={countdown}
            className="text-[180px] leading-none font-black text-white animate-in zoom-in-50 fade-in duration-500"
          >
            {countdown}
          </span>
        </div>
      )}

      {showResult && <ChristmasAnimation />}

      {/* Modal com o resultado */}
      <Dialog open={showResult} onOpenChange={setShowResult}>
        <DialogContent
          className="z-[70] sm:max-w-xl text-center"
          onEscapeKeyDown={(event) => event.preventDefault()}
          onInteractOutside={(event) => event.preventDefault()}
        >
          <div className="space-y-10 py-5">
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                Ganhador(a)
              </p>

              <p>
                <h2 className="text-5xl font-bold text-emerald-700 break-words">
                  {pendingDraw?.ganhador.name}
                </h2>
              </p>
            </div>

            <div className="rounded-full border bg-muted/50 p-4">
              <span className="text-xs font-medium text-muted-foreground">
                Prêmio
              </span>

              {pendingDraw?.award?.name && (
                <p className="text-3xl font-semibold">
                  {pendingDraw?.award?.name}
                </p>
              )}
            </div>
          </div>

          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button variant="outline" className="flex-1" onClick={handleRepeat}>
              <RotateCcw className="mr-2 size-4" />
              Repetir
            </Button>

            <Button
              className="flex-1 bg-emerald-700 hover:bg-emerald-800"
              onClick={handleConfirm}
            >
              Continuar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  );
}
