import { Link, useParams } from "react-router";
import Highlights from "../data/Highlights.json";

export default function Project() {
  const params = useParams();
  const projectId: number = Number(params["id"]);
  const project = Highlights.find((highlight) => highlight.id === projectId);

  const tagsProject =
    project &&
    project.tags.map((tag: string, i: number) => (
      <div
        className={"container border border-black rounded-lg max-w-min p-1"}
        key={i}
      >
        {tag}
      </div>
    ));

  const descriptions =
    project &&
    project.description.map((desc: string, i: number) => (
      <li key={i}>{desc}</li>
    ));

  return project ? (
    <div className="w-screen min-h-screen bg-amber-200  text-gray-700">
      <Link to="/" className="text-bold text-2xl underline text-blue-400 p-2">
        Go Back
      </Link>
      <div className="flex flex-col gap-3 items-center">
        <h1 className="font-bold text-2xl py-8">{project.title}</h1>
        <div className="flex gap-2 p-2">{tagsProject}</div>
        <ul className="list-disc px-8">{descriptions}</ul>
      </div>
    </div>
  ) : (
    <div className="w-screen min-h-screen bg-amber-200 flex flex-col justify-center items-center gap-3 text-gray-700">
      <p className="text-bold text-3xl">
        Project with the id: {projectId} does not exist
      </p>{" "}
      <Link to="/" className="text-bold text-2xl underline text-blue-400">
        Go Back
      </Link>
    </div>
  );
}
