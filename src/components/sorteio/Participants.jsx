import {
  Item,
  ItemContent,
  ItemHeader,
  ItemActions,
  ItemTitle,
  ItemMedia,
} from "../ui/item";

import { FaTrophy } from "react-icons/fa";
import { HiMiniXMark } from "react-icons/hi2";
import { Button } from "../ui/button";

export function ParticipantItem({ name, isWinner }) {
  return (
    <Item size="sm" className="rounded-full bg-background/60">
      {isWinner && (
        <ItemMedia variant="icon">
          <FaTrophy />
        </ItemMedia>
      )}
      <ItemContent>
        <ItemTitle>{name}</ItemTitle>
      </ItemContent>

      <ItemActions>
        {!isWinner && (
          <Button variant="ghost" size="sm">
            <HiMiniXMark className="text-destructive" />
          </Button>
        )}
      </ItemActions>
    </Item>
  );
}

export default function Participants({ list = [] }) {
  return (
    <div className="overflow-y-auto scrollbar-thin grid lg:grid-cols-3 md:grid-cols-2 auto-rows-min gap-2">
      {list.map((v) => (
        <ParticipantItem {...v} />
      ))}
    </div>
  );
}
