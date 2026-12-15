import Participants from "@/components/sorteio/Participants";
import Winners from "@/components/sorteio/Winners";
import { Button } from "@/components/ui/button";

export default function Sorteio({ title, participants = [], awards = [] }) {
  return (
    <main className="size-full max-w-6xl mx-auto flex flex-col gap-6 px-6 py-12">
      <Button variant="icon"></Button>

      <div className="flex flex-col gap-4 rounded-lg h-screen max-h-128 shadow-lg border border-white/20 p-6 backdrop-blur-sm bg-white/10">
        <h1 className="font-bold text-5xl text-white text-center">{title}</h1>
        <Button size="lg" className="w-32 mx-auto">
          Sortear
        </Button>

        <Participants list={participants} />
      </div>

      <div className="flex rounded-lg shadow-lg border border-white/20 p-6 backdrop-blur-sm bg-white/10">
        <Winners list={awards} />
      </div>
    </main>
  );
}
