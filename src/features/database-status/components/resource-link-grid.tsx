import type { ResourceLink } from "../types/database-status-type";

type ResourceLinkGridProps = {
  resources: ResourceLink[];
};

export function ResourceLinkGrid({ resources }: ResourceLinkGridProps) {
  return (
    <section className="grid gap-4 md:grid-cols-3">
      {resources.map((resource) => (
        <a
          className="group rounded-md border border-neutral-200 bg-white p-5 shadow-sm transition hover:border-emerald-300 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
          href={resource.href}
          key={resource.href}
          rel="noopener noreferrer"
          target="_blank"
        >
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-base font-semibold text-neutral-950">
              {resource.label}
            </h3>
            <span
              aria-hidden="true"
              className="text-lg text-neutral-400 transition group-hover:translate-x-1 group-hover:text-emerald-600"
            >
              -&gt;
            </span>
          </div>
          <p className="mt-3 text-sm leading-6 text-neutral-600">
            {resource.description}
          </p>
        </a>
      ))}
    </section>
  );
}
