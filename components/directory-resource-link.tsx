import type { ReactNode } from "react";

type ResourceKind = "checklist" | "calculator" | "sample" | "workbook" | "revision_comparison" | "pilot_scope";

export function DirectoryResourceLink({ href, kind, children }: {
  href: string;
  kind: ResourceKind;
  children: ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
      data-ga-event="directory_resource_open" data-ga-placement="job_directory" data-ga-method={kind}
      className="inline-flex min-h-11 items-center text-sm font-semibold text-terminal underline decoration-terminal/40 underline-offset-4 hover:decoration-terminal">
      {children}<span aria-hidden="true" className="ml-1">↗</span>
    </a>
  );
}
