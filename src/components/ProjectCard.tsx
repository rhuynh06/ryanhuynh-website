import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { cn } from "../lib/utils";
import { FaGithub } from "react-icons/fa";
import { ProjectCardModal } from "./ProjectCardModal";

import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "../components/ui/tooltip";

interface TechLogo {
  name?: string;
  url: string;
}

interface Collaborator {
  name: string;
  affiliation?: string;
}

export interface ProjectCardProps {
  id: string;
  featured: boolean;
  name: string;
  role: string;
  desc: string;
  longDesc: string;
  techStack: TechLogo[];
  websiteLink?: string;
  imageUrl: string;
  githubUrl?: string;
  collaborators?: Collaborator[];
  inProgress?: boolean;
}

export function ProjectCard({
  id,
  featured,
  name,
  role,
  desc,
  longDesc,
  techStack,
  websiteLink,
  imageUrl,
  githubUrl,
  collaborators,
  inProgress,
}: ProjectCardProps) {
  const [flipped, setFlipped] = useState(false);

  const Preview = flipped ? "button" : Dialog.Trigger;
  const invertLogos = new Set([
    "Flask",
    "Express.js",
    "Prisma",
    "PostgreSQL",
    "LiveKit",
    "Next.js",
    "Socket.io",
    "SQLAlchemy",
  ]);

  return (
    <Dialog.Root>
      <article id={id} className="project-card perspective" onClick={() => setFlipped(!flipped)}>
        <div className={cn("relative h-full transition-transform duration-500 motion-reduce:transition-none transform-style-preserve-3d", flipped && "rotate-y-180")}>
          <div className="project-face backface-hidden" inert={flipped}>
            <Preview className="project-preview" aria-label={`Open ${name} details`}
              onClick={event => event.stopPropagation()}>
              <img src={imageUrl} loading="lazy" alt="" />
              <span className="project-badges">
                {featured && <span className="badge-featured">Featured</span>}
                {inProgress && <span className="badge-progress">In Progress</span>}
              </span>
            </Preview>
            <h3>
              {websiteLink ? (
                <a href={websiteLink} target="_blank" rel="noopener noreferrer" onClick={event => event.stopPropagation()}>
                  {name} ↗
                </a>
              ) : name}
            </h3>
            <p className="text-sm">{role}</p>
            <div className="flex justify-center gap-2 mt-3 flex-wrap items-center">
              {githubUrl && (
                <a href={githubUrl} aria-label={`${name} on GitHub`} target="_blank" rel="noopener noreferrer"
                  onClick={event => event.stopPropagation()}>
                  <FaGithub size={20} />
                </a>
              )}
              {techStack.map((logo, i) => (
                <Tooltip key={i}>
                  <TooltipTrigger asChild>
                    <img
                      src={logo.url}
                      alt={logo.name || "Tech logo"}
                      className={cn(
                        "w-6 h-6 hover:scale-110 transition-transform cursor-pointer",
                        logo.name && invertLogos.has(logo.name)
                          ? "dark:invert"
                          : ""
                      )}
                    />
                  </TooltipTrigger>
                  <TooltipContent side="top" align="center" className="max-w-xs">
                    {logo.name || "Tech"}
                  </TooltipContent>
                </Tooltip>
              ))}
            </div>
          </div>

          <div inert={!flipped}
            className="flip-card-back absolute w-full h-full backface-hidden rotate-y-180"
          >
            <span className="flip-card-label">Project overview</span>
            <p className="flip-card-description">
              {desc}
            </p>

            {collaborators && collaborators.length > 0 && (
              <div className="flip-card-collaborators">
                <p className="flip-card-subtitle">Collaborators</p>
                <ul className="space-y-1">
                  {collaborators.map((c, i) => (
                    <li key={i}>
                      {c.name}
                      {c.affiliation && (
                        <span className="flip-card-affiliation">
                          {" "}
                          - {c.affiliation}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {flipped && (
              <Dialog.Trigger className="cursor-pointer underline" onClick={event => event.stopPropagation()}>
                Full details
              </Dialog.Trigger>
            )}
          </div>
        </div>
        <button className="project-flip" aria-pressed={flipped} aria-label={`Toggle ${name} overview`}>
          {flipped ? "Back to preview" : "Overview"}
        </button>
      </article>
      <ProjectCardModal name={name} role={role} inProgress={inProgress} desc={longDesc}
        imageUrl={imageUrl} websiteLink={websiteLink} githubUrl={githubUrl} />
    </Dialog.Root>
  );
}
