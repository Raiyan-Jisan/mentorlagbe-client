
import Link from "next/link";

export default function Logo({
  href = "/",
  className = "",
  textClassName = "",
  accentClassName = "",
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2.5 select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-lg ${className}`}
      aria-label="MentorLagbe home"
    >
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <rect width="36" height="36" rx="10" fill="#312E81" />
        <path
          d="M8.5 25V13.5C8.5 12.6716 9.35066 12.119 10.1045 12.4617L18 16.0505L25.8955 12.4617C26.6493 12.119 27.5 12.6716 27.5 13.5V25"
          stroke="#FFFFFF"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18 16.2V25.2"
          stroke="#A5B4FC"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M18 7.5L20.1 10.3L18 13.1L15.9 10.3L18 7.5Z"
          fill="#F59E0B"
        />
      </svg>

      <span
        className={`font-heading text-xl font-extrabold tracking-tight leading-none text-base-content ${textClassName}`}
      >
        Mentor
        <span className={`text-primary ${accentClassName}`}>
          Lagbe
        </span>
      </span>
    </Link>
  );
}
