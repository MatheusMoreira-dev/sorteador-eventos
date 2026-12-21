import { Item, ItemContent, ItemTitle } from "../ui/item";

export function ParticipantItem({ name }) {
  return (
    <Item size="sm" className="rounded-full bg-white/60">
      <ItemContent>
        <ItemTitle>{name}</ItemTitle>
      </ItemContent>
    </Item>
  );
}

export default function Participants({ list = [] }) {
  return (
    <div className="min-h-0 overflow-y-auto scrollbar-thin scrollbar-thumb-white/50 px-2 grid lg:grid-cols-3 md:grid-cols-2 auto-rows-min gap-2">
      {list.map((v) => (
        <ParticipantItem {...v} />
      ))}
    </div>
  );
}
