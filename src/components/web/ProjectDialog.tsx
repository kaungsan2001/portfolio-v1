import { Button, buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router";
type ProjectInfoType = {
  id: string;
  title: string;
  description: string;
  image: string;
  link: string;
  github: string;
  features: string[];
  techStack: string[];
};

export function ProjectDialog({ project }: { project: ProjectInfoType }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="link"
          className="cursor-pointer underline text-lg text-invert font-semibold"
        >
          {project.title}
        </Button>
      </DialogTrigger>
      <DialogContent
        className="lg:min-w-4xl md:min-w-2xl"
        aria-describedby={project.description}
      >
        <div className="w-full max-h-[80vh] flex flex-col md:flex-row lg:flex-row gap-10 overflow-y-auto no-scrollbar">
          <img
            src={project.image}
            alt={project.title}
            className="w-80 h-auto object-contain mx-auto"
          />
          <div>
            <DialogTitle className="text-2xl font-bold">
              {project.title}
            </DialogTitle>
            <DialogDescription className="text-lg">
              {project.description}
            </DialogDescription>
            <ol>
              <p className="font-bold mt-5 text-lg">Features : </p>
              {project.features.map((feature, index) => (
                <li key={index} className="list-disc text-md">
                  {feature}
                </li>
              ))}
            </ol>

            <p className="font-bold mt-5 text-lg">Tech Stack : </p>
            <ul className="flex flex-wrap gap-2 mt-3">
              {project.techStack.map((tech, index) => (
                <li key={index}>
                  <Badge variant="outline" className="text-md">
                    {tech}
                  </Badge>
                </li>
              ))}
            </ul>
            <div className="flex gap-5 mt-5">
              <Link
                to={project.link}
                target="_blank"
                className={buttonVariants({
                  variant: "default",
                })}
              >
                Live
              </Link>
              <Link
                to={project.github}
                target="_blank"
                className={buttonVariants({
                  variant: "outline",
                })}
              >
                Github
              </Link>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
