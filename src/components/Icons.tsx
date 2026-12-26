import type { ImgHTMLAttributes, ReactNode, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;
type LogoIconProps = ImgHTMLAttributes<HTMLImageElement>;

const PEP_WORDS_ICON_SRC = "/pep-words-logo.svg";

const defaults: IconProps = {
  width: 24,
  height: 24,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.35,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

function icon(props: IconProps, ...children: ReactNode[]) {
  return (
    <svg
      viewBox="0 0 24 24"
      {...defaults}
      {...props}
      className={`inline-block shrink-0 transition-transform ${props.className ?? ""}`}
    >
      {children}
    </svg>
  );
}

export function SearchIcon(props: IconProps) {
  return icon(
    props,
    <circle key="c" cx="11" cy="11" r="6.75" />,
    <path key="l" d="M19.5 19.5L15.8 15.8" />
  );
}

export function ListIcon(props: IconProps) {
  return icon(
    props,
    <path key="a" d="M8 6.5h11M8 12h11M8 17.5h11M4.5 6.5h.01M4.5 12h.01M4.5 17.5h.01" />
  );
}

export function GridIcon(props: IconProps) {
  return icon(
    props,
    <rect key="a" x="4" y="4" width="6.5" height="6.5" rx="1.5" />,
    <rect key="b" x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />,
    <rect key="c" x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />,
    <rect key="d" x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
  );
}

export function CardsIcon(props: IconProps) {
  return <GridIcon {...props} />;
}

export function HeartIcon(props: IconProps) {
  return icon(
    props,
    <path key="a" d="M12 20s-7.5-4.7-7.5-10.5A4.25 4.25 0 0 1 12 6.8a4.25 4.25 0 0 1 7.5 2.7C19.5 15.3 12 20 12 20Z" />
  );
}

export function HeartFilledIcon(props: IconProps) {
  return icon(
    { ...props, fill: "currentColor", stroke: "none" },
    <path key="a" d="M12 20s-7.5-4.7-7.5-10.5A4.25 4.25 0 0 1 12 6.8a4.25 4.25 0 0 1 7.5 2.7C19.5 15.3 12 20 12 20Z" />
  );
}

export function PlayIcon(props: IconProps) {
  return icon(
    props,
    <path key="a" d="M7.5 5.75 18 12l-10.5 6.25V5.75Z" />
  );
}

export function VolumeIcon(props: IconProps) {
  return icon(
    props,
    <path key="a" d="M11 5.5 6.5 9.25H4a.75.75 0 0 0-.75.75v4c0 .41.34.75.75.75h2.5L11 18.5v-13Z" />,
    <path key="b" d="M15 9.25a4.2 4.2 0 0 1 0 5.5" />,
    <path key="c" d="M18 6.5a8 8 0 0 1 0 11" />
  );
}

export function EyeIcon(props: IconProps) {
  return icon(
    props,
    <path key="a" d="M2.75 12S6.25 6.25 12 6.25 21.25 12 21.25 12 17.75 17.75 12 17.75 2.75 12 2.75 12Z" />,
    <circle key="b" cx="12" cy="12" r="2.75" />
  );
}

export function QuizIcon(props: IconProps) {
  return icon(
    props,
    <rect key="a" x="4.5" y="3.75" width="15" height="16.5" rx="2" />,
    <path key="b" d="m9 12.25 2 2 4-4.5" />
  );
}

export function ChevronLeftIcon(props: IconProps) {
  return icon(props, <path key="a" d="M15 18.5 8.5 12 15 5.5" />);
}

export function ChevronRightIcon(props: IconProps) {
  return icon(props, <path key="a" d="M9 5.5 15.5 12 9 18.5" />);
}

export function BookIcon(props: IconProps) {
  return icon(
    props,
    <path key="l" d="M4 5.5c2.5-.55 4.8-.1 8 1.65v12.1c-3-1.5-5.3-2-8-1.5V5.5Z" />,
    <path key="r" d="M20 5.5c-2.5-.55-4.8-.1-8 1.65v12.1c3-1.5 5.3-2 8-1.5V5.5Z" />
  );
}

export function GraduationCapIcon(props: IconProps) {
  return icon(
    props,
    <path key="a" d="M3 9.5 12 5l9 4.5-9 4.5-9-4.5Z" />,
    <path key="b" d="M6.5 11.5v4.25c0 1.4 2.46 2.75 5.5 2.75s5.5-1.35 5.5-2.75V11.5" />,
    <path key="c" d="M20 10v5" />
  );
}

export function FileTextIcon(props: IconProps) {
  return icon(
    props,
    <path key="a" d="M14 3.5H6.5A1.75 1.75 0 0 0 4.75 5.25v13.5c0 .97.78 1.75 1.75 1.75h11a1.75 1.75 0 0 0 1.75-1.75V8.75L14 3.5Z" />,
    <path key="b" d="M14 3.5v5.25h5.25M8.5 13h7M8.5 16.5h4.5" />
  );
}

export function LanguageIcon(props: IconProps) {
  return icon(
    props,
    <path key="a" d="M4.5 6.5h9M9 4.5v2M11.5 6.5c-.6 3.1-2.7 5.7-6 7.5M6.75 9.25c1.1 1.6 2.7 3.1 4.75 4.25" />,
    <path key="b" d="m13 19.5 3.5-8.5 3.5 8.5M14.2 16.75h4.6" />
  );
}

export function LayersIcon(props: IconProps) {
  return icon(
    props,
    <path key="a" d="M12 4.5 3.75 9 12 13.5 20.25 9 12 4.5Z" />,
    <path key="b" d="M3.75 13 12 17.5 20.25 13" />,
    <path key="c" d="M3.75 16.75 12 21.25l8.25-4.5" />
  );
}

export function PrinterIcon(props: IconProps) {
  return icon(
    props,
    <path key="a" d="M7 8.5V4.5h10v4" />,
    <path key="b" d="M7 16.5H5.25A1.75 1.75 0 0 1 3.5 14.75v-4.5A1.75 1.75 0 0 1 5.25 8.5h13.5a1.75 1.75 0 0 1 1.75 1.75v4.5a1.75 1.75 0 0 1-1.75 1.75H17" />,
    <rect key="c" x="7" y="13.5" width="10" height="6" rx="1" />
  );
}

export function ShareIcon(props: IconProps) {
  return icon(
    props,
    <circle key="a" cx="17.5" cy="5.5" r="2.25" />,
    <circle key="b" cx="6.5" cy="12" r="2.25" />,
    <circle key="c" cx="17.5" cy="18.5" r="2.25" />,
    <path key="d" d="M8.5 10.9 15.5 6.6M8.5 13.1l7 4.3" />
  );
}

export function PlusIcon(props: IconProps) {
  return icon(props, <path key="a" d="M12 5v14M5 12h14" />);
}

export function TrashIcon(props: IconProps) {
  return icon(
    props,
    <path key="a" d="M4.5 6.5h15M9.5 4h5M6.5 6.5l.8 12.2a1.75 1.75 0 0 0 1.75 1.65h5.9a1.75 1.75 0 0 0 1.75-1.65l.8-12.2M10 10.5v6M14 10.5v6" />
  );
}

export function CloseIcon(props: IconProps) {
  return icon(props, <path key="a" d="M6 6l12 12M18 6 6 18" />);
}

export function CheckIcon(props: IconProps) {
  return icon(props, <path key="a" d="m5 12.5 4.5 4.5L19 7.5" />);
}

export function ArrowRightIcon(props: IconProps) {
  return icon(props, <path key="a" d="M5 12h14M13.5 6.5 19 12l-5.5 5.5" />);
}

export function RefreshIcon(props: IconProps) {
  return icon(
    props,
    <path key="a" d="M19.25 12a7.25 7.25 0 1 1-1.9-4.9L19.5 9.25" />,
    <path key="b" d="M19.5 4.75v4.5H15" />
  );
}

export function HomeIcon(props: IconProps) {
  return icon(
    props,
    <path key="a" d="M3.75 10.75 12 4l8.25 6.75" />,
    <path key="b" d="M6 9.25v9.5c0 .69.56 1.25 1.25 1.25h9.5c.69 0 1.25-.56 1.25-1.25v-9.5" />,
    <path key="c" d="M10 20v-5.25h4V20" />
  );
}

export function SparklesIcon(props: IconProps) {
  return icon(
    props,
    <path key="a" d="M12 3.5 13.7 8.8 19 10.5 13.7 12.2 12 17.5 10.3 12.2 5 10.5 10.3 8.8 12 3.5Z" />,
    <path key="b" d="M18.5 16v3M17 17.5h3" />
  );
}

export function ClockIcon(props: IconProps) {
  return icon(
    props,
    <circle key="a" cx="12" cy="12" r="8" />,
    <path key="b" d="M12 7.75V12l3 1.75" />
  );
}

export function WrenchIcon(props: IconProps) {
  return icon(
    props,
    <path key="a" d="M14.7 6.3a4.25 4.25 0 0 0 5.45 5.45l-8.1 8.1a1.75 1.75 0 0 1-2.48-2.48l8.1-8.1a4.25 4.25 0 0 0-2.97-2.97Z" />
  );
}

export function LogoIcon({ className = "h-6 w-6", alt = "", ...props }: LogoIconProps) {
  return (
    <img
      src={PEP_WORDS_ICON_SRC}
      alt={alt}
      aria-hidden={alt === "" ? true : undefined}
      decoding="async"
      className={`inline-block shrink-0 object-contain ${className}`}
      {...props}
    />
  );
}
