import { Link } from "react-router";
import type { HighlightProps } from "../interfaces/interfaces";
export default function Highlight({
  id,
  title,
  description,
  tags,
}: HighlightProps) {
  const tagsHighlights = tags.map((tag: string, i: number) => (
    <div
      className={"container border border-black rounded-lg max-w-min p-1"}
      key={i}
    >
      {tag}
    </div>
  ));
  return (
    <div className="container border-2 w-60 border-black rounded-sm p-2 gap-0.5">
      <h2 className="font-semibold text-xl pb-4">{title}</h2>
      <p className="py-2">
        {description[0].length > 100
          ? `${description[0].substring(0, 100)}...`
          : description[0]}
      </p>
      <Link
        to={`projects/${id}`}
        className="font-bold flex justify-center py-2.5 underline text-blue-400"
      >
        Details Here
      </Link>
      <div className="flex gap-1.5 overflow-x-auto pb-1">{tagsHighlights}</div>
    </div>
  );
}
