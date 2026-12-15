import {
  Item,
  ItemContent,
  ItemHeader,
  ItemActions,
  ItemTitle,
  ItemMedia,
} from "../ui/item";

import { FaTrophy } from "react-icons/fa";

export function WinnerItem({ name, award }) {
  return (
    <Item size="sm" className="rounded-full bg-white/60">
      <ItemMedia variant="icon">
        <FaTrophy />
      </ItemMedia>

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

export default function Winners({ list }) {
  return <div></div>;
}
