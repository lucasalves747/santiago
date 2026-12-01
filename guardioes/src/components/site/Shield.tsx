type ShieldProps = {
  size?: number;
  className?: string;
  strokeWidth?: number;
  filled?: boolean;
};

export default function Shield({ size = 36, className = "", strokeWidth = 1.6, filled = false }: ShieldProps) {
  return (
    <svg
      width={size}
      height={size * 1.16}
      viewBox="0 0 120 140"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M60 5.5 111 24v41.5c0 34.6-21.9 58.3-51 70.5C30.9 123.8 9 100.1 9 65.5V24L60 5.5Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        fill={filled ? "currentColor" : "none"}
        fillOpacity={filled ? 0.08 : 0}
      />
      <path
        d="M60 15 101 30v35.5c0 28.6-17.7 48.7-41 59.5-23.3-10.8-41-30.9-41-59.5V30L60 15Z"
        stroke="currentColor"
        strokeOpacity={0.36}
        strokeWidth={strokeWidth * 0.6}
      />
      <path d="M60 31v74" stroke="currentColor" strokeOpacity={0.5} strokeWidth={strokeWidth * 0.6} />
      <path
        d="M38 52v32M49 44v48M71 44v48M82 52v32"
        stroke="currentColor"
        strokeWidth={strokeWidth * 1.8}
        strokeLinecap="square"
      />
      <circle cx="60" cy="109" r="3" fill="currentColor" />
    </svg>
  );
}
