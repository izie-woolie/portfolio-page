import type { HighlightProps } from "../interfaces/interfaces";
export default function Highlight({
  title,
  description,
  tags,
}: HighlightProps) {
  const tagsHighlights = tags.map((tag: string) => (
    <div className={"container border border-black rounded-lg max-w-min p-1"}>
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
      <p className="font-bold text-center">Details Here</p>
      <div className="flex gap-0.5 overflow-x-auto pb-1">{tagsHighlights}</div>
    </div>
  );
}
