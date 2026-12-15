import Participants from "@/components/sorteio/Participants";
import Awards from "@/components/sorteio/Awards";
import { Button } from "@/components/ui/button";

export default function Sorteio({ title, participants = [], awards = [] }) {
  return (
    <main className="size-full max-w-6xl mx-auto flex flex-col gap-2 px-6 py-12">
      <div class="w-full aspect-[3/1] md:aspect-[5/1] overflow-hidden shadow-2xl">
        <img
          src="/img_cover.webp"
          alt="Cabeçalho"
          class="w-full h-full object-cover object-[50%_50%] rounded-lg"
        />
      </div>

      <div className="flex flex-col gap-4 rounded-lg h-screen max-h-128 shadow-2xl border p-6 bg-background/50">
        <Button className="w-32 mx-auto">Sortear</Button>
        <Participants list={participants} />
      </div>

      <Awards list={awards} />
    </main>
  );
}
