import { projects } from "../data/content";
import { ArrowIcon } from "./Icons";
import Section from "./Section";

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <ul className="space-y-12">
        {projects.map((project) => (
          <li key={project.title}>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <img
                src={project.image}
                alt={project.imageAlt}
                width={project.width}
                height={project.height}
                loading="lazy"
                className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </a>
            <div className="mt-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="font-semibold">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline hover:underline-offset-4"
                >
                  {project.title}
                </a>
              </h3>
              <p className="shrink-0 text-sm text-zinc-500 tabular-nums dark:text-zinc-400">{project.year}</p>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{project.description}</p>
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium hover:underline hover:underline-offset-4"
            >
              {project.linkLabel ?? "Try it"} <ArrowIcon />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
