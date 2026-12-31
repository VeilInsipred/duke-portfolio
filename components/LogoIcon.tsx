import { logoMap, type LogoSlug } from "@/lib/logos";

type Props = {
  slug: LogoSlug | string;
  className?: string;
  colored?: boolean;
  title?: string;
};

export default function LogoIcon({ slug, className, colored = true, title }: Props) {
  const logo = logoMap[slug];
  if (!logo) return null;
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      role="img"
      aria-label={title ?? logo.name}
      aria-hidden={title === "" ? true : undefined}
    >
      <path d={logo.path} fill={colored ? `#${logo.hex}` : "currentColor"} />
    </svg>
  );
}
