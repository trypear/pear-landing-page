type Props = {
  className?: string;
  title?: string;
};

export default function CortexLogo({
  className = "h-7 w-7",
  title = "Cortex",
}: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
    >
      <path
        d="M16 2.5 27.7 9.25v13.5L16 29.5 4.3 22.75V9.25L16 2.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M16 8.6v4.2M22.4 19.9l-4.3-2.4M9.6 19.9l4.3-2.4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="16" cy="16" r="3.1" fill="currentColor" />
      <circle cx="16" cy="8.5" r="1.5" fill="currentColor" />
      <circle cx="22.5" cy="20" r="1.5" fill="currentColor" />
      <circle cx="9.5" cy="20" r="1.5" fill="currentColor" />
    </svg>
  );
}
