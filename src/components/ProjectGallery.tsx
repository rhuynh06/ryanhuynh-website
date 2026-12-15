import { featured } from "../data/featured.json";
import { useState } from "react";
import { projectList, filters, type ProjectFilter } from "../lib/catalog";
import { ProjectCard } from "./ProjectCard";

export function ProjectGallery() {
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const [expanded, setExpanded] = useState(false);
  const { cards, expandable } = projectList(filter, expanded, featured);

  return (
    <>
      <div className="project-filters" role="group" aria-label="Filter projects">
        {filters.map(label => (
          <button key={label} aria-pressed={filter === label} onClick={() => {
            setFilter(label);
            setExpanded(false);
          }}>
            {label}
          </button>
        ))}
      </div>
      <div className="card-grid project-grid" id="project-list">
        {cards.map(project => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
      {expandable && (
        <button className="show-projects nav-link" aria-expanded={expanded} aria-controls="project-list"
          onClick={() => {
            setExpanded(!expanded);
            if (expanded) document.getElementById("projects")?.scrollIntoView();
          }}>
          {expanded ? "Show less ↑" : "Show all →"}
        </button>
      )}
    </>
  );
}
