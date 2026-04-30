import Highlights from "../data/Highlights.json";
import Highlight from "./Highlight";
export default function Main() {
  const description: string =
    "Fresh Software Engineering graduate specializing in Java and JavaScript/TypeScript development. Have experience in developing backend logic, RESTful API design, and building dynamic web interfaces through academic projects and self-driven learning. A determined learner who is ready to add value from day one.";

  const email: string = "Email";
  const github: string = "GitHub";
  const emailLink: string = "mailto:woolie@gmail.com";
  const githubLink: string = "https://github.com/izie-woolie";

  const highlightItems = Highlights.map((highlightItem) => {
    return <Highlight {...highlightItem} key={highlightItem.id} />;
  });

  return (
    <div className="w-screen min-h-screen bg-amber-200 flex flex-col justify-center items-center gap-3 text-gray-700">
      <section className="container border-2 border-black rounded-sm p-2 text-center text-balance">
        <h1 className="font-bold text-2xl pb-8">Woolie's Portfolio Website</h1>
        <p>{description}</p>
      </section>
      <section className="container border-2 border-black rounded-sm p-2 flex justify-evenly">
        <div>
          <div>
            <span>Email: </span>
            <a href={emailLink} className="underline text-blue-400">
              {email}
            </a>
          </div>
        </div>

        <div>
          <div>
            <span>GitHub: </span>
            <a href={githubLink} className="underline text-blue-400">
              {github}
            </a>
          </div>
        </div>
      </section>
      <section className="container border-black rounded-sm p-0.5 flex justify-between">
        {highlightItems}
      </section>
    </div>
  );
}
