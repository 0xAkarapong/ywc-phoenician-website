import type { ReactNode } from "react";

export interface TitleSectionProps {
  eyebrow?: string;
  eyebrowStyle?: "pill" | "plain";
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  variant?: "light" | "ocean" | "terracotta" | "dark";
  compact?: boolean;
  className?: string;
}

export function TitleSection({
  eyebrow,
  eyebrowStyle = "pill",
  title,
  description,
  children,
  variant = "light",
  compact = false,
  className = "",
}: TitleSectionProps) {
  const classes = [
    "title-section",
    `title-section--${variant}`,
    `title-section--eyebrow-${eyebrowStyle}`,
    compact ? "title-section--compact" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={classes}>
      {eyebrow ? <p className="title-section-eyebrow">{eyebrow}</p> : null}
      <h2 className="title-section-heading">{title}</h2>
      {description ? (
        <div className="title-section-desc">
          {typeof description === "string" ? <p>{description}</p> : description}
        </div>
      ) : null}
      {children ? <div className="title-section-extra">{children}</div> : null}
    </header>
  );
}
