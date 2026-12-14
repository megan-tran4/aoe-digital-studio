type SectionTitleProps = {
  prefix?: string;
  script: string;
  suffix?: string;
  tone?: "rose" | "teal" | "orange" | "light";
  align?: "left" | "center";
  className?: string;
};

export function SectionTitle({ prefix, script, suffix, tone = "rose", align = "center", className = "" }: SectionTitleProps) {
  return (
    <h2 className={`section-title section-title--${tone} section-title--${align} ${className}`}>
      {prefix && <span className="section-title__plain">{prefix}</span>}
      <span className="section-title__script">{script}</span>
      {suffix && <span className="section-title__plain">{suffix}</span>}
    </h2>
  );
}
