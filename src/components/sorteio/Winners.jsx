import {
  Item,
  ItemContent,
  ItemDescription,
  ItemTitle,
  ItemMedia,
} from "../ui/item";

import { FaTrophy } from "react-icons/fa";

export function WinnerItem({ name, award }) {
  return (
    <Item className=" bg-white/60 min-w-64">
      <ItemMedia variant="icon">
        <FaTrophy className="text-yellow-500" />
      </ItemMedia>

      <ItemContent>
        <ItemTitle>{name}</ItemTitle>
        <ItemDescription>{award?.name}</ItemDescription>
      </ItemContent>
    </Item>
  );
}

export default function Winners({ list }) {
  return (
    <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-white/50 w-full pb-2 flex gap-2">
      {list.map((v) => (
        <WinnerItem {...v} />
      ))}
    </div>
  );
}
