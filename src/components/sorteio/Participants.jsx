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
    <Item
      variant="outline"
      className={
        isWinner
          ? "bg-yellow-300/5 rounded-full max-h-12"
          : "rounded-full max-h-16"
      }
    >
      {isWinner && (
        <ItemMedia variant="icon">
          <FaTrophy className="text-yellow-500" />
        </ItemMedia>
      )}
      <ItemContent>
        <ItemTitle className={isWinner ? "text-yellow-700" : ""}>
          {name}
        </ItemTitle>
      </ItemContent>

      <ItemActions>
        {!isWinner && (
          <Button variant="ghost">
            <HiMiniXMark className="text-destructive" />
          </Button>
        )}
      </ItemActions>
    </Item>
  );
}

export default function Participants({ list = [] }) {
  return (
    <div className="overflow-y-auto grid lg:grid-cols-3 md:grid-cols-2 auto-rows-min gap-2 max-h-80 h-80">
      {list.map((v) => (
        <ParticipantItem {...v} />
      ))}
    </div>
  );
}
