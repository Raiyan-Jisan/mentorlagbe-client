export default function Avatar({ src, name = "", size = "md", className = "" }) {
  const sizes = {
    sm: "h-8 w-8 text-xs",
    md: "h-9 w-9 text-sm",
    lg: "h-12 w-12 text-base",
    xl: "h-16 w-16 text-xl",
  };

  const initials = (name || "U")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");

  if (src) {
    return (
      <img
        src={src}
        alt={name || "User avatar"}
        className={`rounded-full object-cover border border-base-300 bg-base-200 shrink-0 ${sizes[size] || sizes.md} ${className}`}
        referrerPolicy="no-referrer"
      />
    );
  }

  return (
    <div
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-primary/12 font-heading font-bold text-primary border border-primary/20 ${sizes[size] || sizes.md} ${className}`}
      aria-label={name || "User avatar"}
    >
      {initials || "U"}
    </div>
  );
}
