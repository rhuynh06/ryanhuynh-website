import { projects } from "../data/projects";

export const filters = ["All", "Featured", "Full-stack", "AI", "Hackathon", "Frontend"] as const;
export type ProjectFilter = typeof filters[number];

const pageSize = 6;
const newestFirst = [...projects].sort((a, b) => b.createdDate.localeCompare(a.createdDate));

export function projectList(filter: ProjectFilter, expanded: boolean, selected: string[]) {
  const matches = newestFirst.filter(project => {
    if (filter === "All") return true;
    if (filter === "Featured") return selected.includes(project.id);
    return project.categories.includes(filter);
  });
  const visible = expanded ? matches : matches.slice(0, pageSize);
  return {
    cards: visible.map(project => ({ ...project, featured: selected.includes(project.id) })),
    expandable: matches.length > pageSize,
  };
}
