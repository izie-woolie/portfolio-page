import Highlight from "./Highlight";
import type { HighlightProps } from "../interfaces/interfaces";
export default function Main() {
  const description: string =
    "Fresh Software Engineering graduate specializing in Java and JavaScript/TypeScript development. Have experience in developing backend logic, RESTful API design, and building dynamic web interfaces through academic projects and self-driven learning. A determined learner who is ready to add value from day one.";

  const email: string = "Email";
  const github: string = "GitHub";
  const emailLink: string = "mailto:woolie@gmail.com";
  const githubLink: string = "https://github.com/izie-woolie";

  const highlightObj: HighlightProps[] = [
    {
      title: "E-Sport Tournament Management System",
      description: [
        "Constructed a CI/CD pipeline using GitHub Actions to automate builds and deployments of a .NET application to AWS Elastic Container Service with Docker.",
        "Configured data persistence by connecting the containerized application to an AWS RDS PostgreSQL instance for reliable tournament data storage.",
        "Designed and developed frontend interfaces using Next.js, contributing to a cohesive and performant user experience across the platform.",
      ],
      tags: [
        "cicd",
        "c#",
        "aws",
        "sql",
        "javascript",
        "typescript",
        "nextjs",
        ".net",
      ],
    },
    {
      title: "Assessment Management System",
      description: [
        "Developed a JavaFX desktop application using SceneBuilder to build a structured, MVC-compliant UI for managing assessments.",
        "Engineered a JSON-based data store as the persistence layer, adhering to a no-database constraint while maintaining data integrity.",
        "Implemented role-based data restriction logic within the MVC architecture to control access to assessment records.",
      ],
      tags: ["java", "javafx"],
    },
    {
      title: "Senior Care Home Services System",
      description: [
        "Built a web application using PHP connected to a MySQL database via WAMP server, supporting core service management workflows.",
        "Designed and structured the relational database schema, handling table relationships and query logic for care home operations.",
        "Enhanced frontend usability with minimal JavaScript interactivity, keeping the stack lightweight while maintaining responsive UI behavior.",
      ],
      tags: ["php", "sql", "javascript"],
    },
  ];

  const highlightItems = highlightObj.map((highlightItem) => {
    return <Highlight {...highlightItem} />;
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
