import LogoLoop from "../LogoLoop";
import {
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiExpress,
  SiPostgresql,
  SiGit,
  SiGithub,
} from "react-icons/si";
import { useTheme } from "@/providers/ThemeProvider";

const teckstacks = [
  { node: <SiHtml5 />, title: "HTML", href: "https://html.com" },
  { node: <SiCss />, title: "CSS", href: "https://css.com" },
  {
    node: <SiJavascript />,
    title: "JavaScript",
    href: "https://javascript.com",
  },
  { node: <SiReact />, title: "React", href: "https://react.dev" },
  {
    node: <SiTypescript />,
    title: "TypeScript",
    href: "https://www.typescriptlang.org",
  },
  {
    node: <SiTailwindcss />,
    title: "Tailwind CSS",
    href: "https://tailwindcss.com",
  },
  {
    node: <SiExpress />,
    title: "Express",
    href: "https://expressjs.com",
  },
  {
    node: <SiPostgresql />,
    title: "Postgresql",
    href: "https://www.postgresql.org",
  },
  { node: <SiGit />, title: "Git", href: "https://git-scm.com/" },
  { node: <SiGithub />, title: "Github", href: "https://github.com" },
];

const TechStackSection = () => {
  const { theme } = useTheme();
  return (
    <section className="pt-20" id="tech-stack">
      <h2 className="text-2xl font-bold">Tech Stack</h2>
      <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-4">
        {teckstacks.map((tech) => (
          <a
            key={tech.title}
            href={tech.href}
            className="flex items-center gap-2"
            target="_blank"
          >
            {tech.node}
            <p>{tech.title}</p>
          </a>
        ))}
      </div>
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          marginTop: "20px",
        }}
      >
        {/* Basic horizontal loop */}
        <LogoLoop
          logos={teckstacks}
          speed={100}
          direction="left"
          logoHeight={30}
          gap={60}
          hoverSpeed={10}
          fadeOut
          fadeOutColor={theme === "dark" ? "#0A0A0A" : "white"}
          scaleOnHover
          ariaLabel="Technology partners"
        />
      </div>
    </section>
  );
};

export default TechStackSection;
