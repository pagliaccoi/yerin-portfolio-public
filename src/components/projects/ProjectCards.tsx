import type { CSSProperties, ReactNode } from "react";
import type { ElementProps } from "../ui/Content";

export function ContributionMeter({
  barStyle,
  ...props
}: ElementProps & { barStyle: CSSProperties }) {
  return (
    <div {...props}>
      <span style={barStyle} />
    </div>
  );
}
export function RoleSummary({ heading }: { heading: ReactNode }) {
  return (
    <div className="role-summary">
      <span className="eyebrow">MY ROLE</span>
      <h2>{heading}</h2>
    </div>
  );
}
export function ProjectCard({
  className,
  href,
  children,
}: {
  className?: string;
  href: string;
  children: ReactNode;
}) {
  return (
    <article className={className ?? "work-card"}>
      <a href={href} className="project-link">
        {children}
      </a>
    </article>
  );
}
export function ProjectMeta({
  period,
  heading,
  description,
}: {
  period: ReactNode;
  heading: ReactNode;
  description: ReactNode;
}) {
  return (
    <div className="project-meta">
      <p>{period}</p>
      <h3>{heading}</h3>
      <span>{description}</span>
    </div>
  );
}
export function MoreCard({
  href,
  heading,
  description,
}: {
  href: string;
  heading: ReactNode;
  description: ReactNode;
}) {
  return (
    <a className="more-card" href={href}>
      <h3>
        {heading}
        <span aria-hidden="true">↗</span>
      </h3>
      <p>{description}</p>
    </a>
  );
}
