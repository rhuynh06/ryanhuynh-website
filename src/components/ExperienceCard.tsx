import * as Dialog from "@radix-ui/react-dialog";
import { projects } from "../data/projects";
import { ProjectCardModal } from "./ProjectCardModal";
import type { experiences } from "../data/experiences";

export function ExperienceCard({ name, website, position, dates, imageUrl, desc, highlights }: typeof experiences[number]) {
  const logo = <img src={imageUrl} alt="" loading="lazy" />;
  const link = website && { href: website, target: "_blank", rel: "noreferrer" };

  return (
    <article className="experience-row">
      {link ? <a {...link} className="self-start" aria-label={name}>{logo}</a> : logo}
      <div>
        <h3>{link ? <a {...link}>{name}</a> : name}</h3>
        <p className="experience-role">{position}</p>
        <p className="text-sm">{dates}</p>
      </div>
      {highlights ? (
        <ul className="space-y-4">
          {highlights.map(highlight => {
            const { title, detail } = highlight;
            const project = "projectId" in highlight && projects.find(p => p.id === highlight.projectId);
            return (
              <li key={title}>
                {project ? (
                  <Dialog.Root>
                    <Dialog.Trigger className="experience-project">{title}</Dialog.Trigger>
                    <ProjectCardModal {...project} desc={project.longDesc} />
                  </Dialog.Root>
                ) : (
                  <strong>{"link" in highlight && highlight.link
                    ? <a href={highlight.link} target="_blank" rel="noreferrer">{title} ↗</a>
                    : title}</strong>
                )}
                <p>{detail}</p>
              </li>
            );
          })}
        </ul>
      ) : <p>{desc}</p>}
    </article>
  );
}
