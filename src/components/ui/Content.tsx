import type {
  HTMLAttributes,
  ReactNode,
} from "react";
type DataAttributes = { [key: `data-${string}`]: string | undefined };
export type ElementProps<T extends HTMLElement = HTMLDivElement> =
  HTMLAttributes<T> & DataAttributes;
export type HeadingProps = ElementProps & {
  eyebrow: ReactNode;
  heading: ReactNode;
  lead?: ReactNode;
  eyebrowProps?: ElementProps<HTMLParagraphElement>;
  titleProps?: ElementProps<HTMLHeadingElement>;
  leadProps?: ElementProps<HTMLParagraphElement>;
};

// Shared heading slots match the Figma title component and preserve existing per-page IDs.
export function SectionHeading({
  eyebrow,
  heading,
  lead,
  eyebrowProps,
  titleProps,
  leadProps,
  ...props
}: HeadingProps) {
  return (
    <div {...props}>
      <p {...eyebrowProps}>{eyebrow}</p>
      <h2 {...titleProps}>{heading}</h2>
      {lead != null && <p {...leadProps}>{lead}</p>}
    </div>
  );
}
export function SkillCard({
  title,
  description,
  tools,
  methods,
}: {
  title: ReactNode;
  description: ReactNode;
  tools: ReactNode;
  methods: ReactNode[];
}) {
  return (
    <article className="skill-card">
      <h3>{title}</h3>
      <p className="skill-description">{description}</p>
      <div className="skill-toolset">
        <h4>Tools</h4>
        <p>{tools}</p>
      </div>
      <div className="skill-methods">
        <h4 className="sr-only">활용 기술·방법</h4>
        {methods.map((method, i) => (
          <p key={i}>{method}</p>
        ))}
      </div>
    </article>
  );
}
export function CredentialGroup({
  title,
  children,
  ...props
}: Omit<ElementProps, "title"> & { title: ReactNode }) {
  return (
    <div {...props}>
      <h3>{title}</h3>
      {children}
    </div>
  );
}
type Tool = { src: string; alt: string };
export function ToolStack({
  tools,
  ...props
}: ElementProps & { tools: readonly Tool[] }) {
  return (
    <div {...props}>
      {tools.map((tool) => (
        <img
          key={tool.alt}
          src={tool.src}
          alt={tool.alt}
          width="24"
          height="24"
        />
      ))}
    </div>
  );
}
