import Participants from "@/components/sorteio/Participants";
import Awards from "@/components/sorteio/Awards";
import { Button } from "@/components/ui/button";

export default function Sorteio({ title, participants = [], awards = [] }) {
  return (
    <main className="my-20 size-full flex flex-col gap-6">
      <h1 className="font-bold text-3xl">{title}</h1>

      <Participants list={participants} />
      <Awards list={awards} />

      <Button className="w-32 mx-auto">Sortear</Button>
    </main>
  );
}
