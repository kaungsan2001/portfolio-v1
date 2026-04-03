import ShinyText from "../ShinyText";
import { ProjectDialog } from "./ProjectDialog";
import { useTheme } from "@/providers/ThemeProvider";
import data from "@/data/projects.json";

const ProjectsSection = () => {
  const { theme } = useTheme();
  return (
    <section className="pt-20" id="projects">
      <ShinyText
        text="Projects"
        speed={3}
        delay={4}
        color={theme === "dark" ? "#ffffff" : "#000000"}
        shineColor="#ffffff"
        spread={120}
        direction="left"
        yoyo={false}
        pauseOnHover={false}
        disabled={false}
        className="text-2xl font-bold"
      />
      <div className="mt-5 space-y-5">
        <ul className="space-y-5">
          {data.projects.map((project) => (
            <li key={project.id}>
              <h3>
                <ProjectDialog project={project} />
              </h3>
              <p className="mt-2">{project.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ProjectsSection;
