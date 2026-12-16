import {
  Item,
  ItemContent,
  ItemHeader,
  ItemActions,
  ItemTitle,
  ItemMedia,
} from "../ui/item";

import { HiMiniXMark } from "react-icons/hi2";
import { Button } from "../ui/button";

export function ParticipantItem({ name }) {
  return (
    <Item size="sm" className="rounded-full bg-white/60">
      <ItemContent>
        <ItemTitle>{name}</ItemTitle>
      </ItemContent>

      <ItemActions>
        <Button variant="icon" size="xs">
          <HiMiniXMark className="text-destructive" />
        </Button>
      </ItemActions>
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
