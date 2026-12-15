import type { experiences } from "../data/experiences";

export function ExperienceCard({ name, position, dates, imageUrl, desc, highlights }: typeof experiences[number]) {
  return (
    <article className="experience-row">
      <img src={imageUrl} alt="" loading="lazy" />
      <div>
        <h3>{name}</h3>
        <p className="experience-role">{position}</p>
        <p className="text-sm">{dates}</p>
      </div>
      {highlights ? (
        <ul className="space-y-4">
          {highlights.map(({ title, link, detail }) => (
            <li key={title}>
              <strong>{link ? <a href={link} target="_blank" rel="noreferrer">{title} ↗</a> : title}</strong>
              <p>{detail}</p>
            </li>
          ))}
        </ul>
      ) : <p>{desc}</p>}
    </article>
  );
}
