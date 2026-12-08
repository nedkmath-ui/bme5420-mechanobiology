import React from "react";

export type RobotMood = "idle" | "asking" | "happy" | "oops" | "celebrate";

interface RobotMascotProps {
  mood?: RobotMood;
  size?: number;
  className?: string;
  waving?: boolean;
}

/**
 * Clean flat-geometric Robot Engineer inspired by Slide 2's mascot
 * (yellow hard hat, gear overalls, glowing cyan screen eyes) with reactive expressions.
 */
export const RobotMascot: React.FC<RobotMascotProps> = ({
  mood = "idle",
  size = 96,
  className = "",
  waving = false,
}) => {
  const uid = React.useId().replace(/:/g, "");

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 124"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${uid}-hat`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
        <linearGradient id={`${uid}-metal`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F1F5F9" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>
        <linearGradient id={`${uid}-overalls`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      {/* Body / Overalls */}
      <rect
        x="30"
        y="76"
        width="60"
        height="42"
        rx="16"
        fill={`url(#${uid}-metal)`}
      />
      <path
        d="M 34,82 L 45,82 L 45,94 L 75,94 L 75,82 L 86,82 L 88,112 C 88,116 84,118 80,118 L 40,118 C 36,118 32,116 32,112 Z"
        fill={`url(#${uid}-overalls)`}
      />
      {/* Gear badge on overalls */}
      <circle cx="60" cy="105" r="8" fill="#78350F" opacity="0.9" />
      <circle cx="60" cy="105" r="3.4" fill="#FDE68A" />

      {/* Left & Right Robot Arms / Gloves */}
      <g
        style={{
          transformOrigin: "26px 88px",
          transform:
            mood === "celebrate"
              ? "rotate(26deg)"
              : mood === "asking"
                ? "rotate(12deg)"
                : "rotate(0deg)",
          transition: "transform 260ms ease",
        }}
      >
        <rect x="14" y="82" width="16" height="22" rx="8" fill="#CBD5E1" />
        <circle cx="22" cy="104" r="8" fill="#F8FAFC" />
      </g>
      <g
        className={waving ? "robot-arm-wave" : undefined}
        style={{
          transformOrigin: "94px 88px",
          transform: waving
            ? undefined
            : mood === "celebrate" || mood === "happy"
              ? "rotate(-28deg)"
              : mood === "oops"
                ? "rotate(-14deg)"
                : "rotate(0deg)",
          transition: "transform 260ms ease",
        }}
      >
        <rect x="90" y="82" width="16" height="22" rx="8" fill="#CBD5E1" />
        <circle cx="98" cy="104" r="8" fill="#F8FAFC" />
      </g>

      {/* Neck */}
      <rect x="49" y="68" width="22" height="12" rx="4" fill="#64748B" />

      {/* Head (tilts slightly on oops/asking) */}
      <g
        style={{
          transformOrigin: "60px 54px",
          transform:
            mood === "oops"
              ? "rotate(-6deg)"
              : mood === "asking"
                ? "rotate(4deg)"
                : "rotate(0deg)",
          transition: "transform 260ms ease",
        }}
      >
        {/* Ear bolts */}
        <circle cx="24" cy="48" r="7" fill="#64748B" />
        <circle cx="96" cy="48" r="7" fill="#64748B" />

        {/* Metallic head shell */}
        <rect
          x="26"
          y="22"
          width="68"
          height="50"
          rx="18"
          fill={`url(#${uid}-metal)`}
        />

        {/* Dark screen visor */}
        <rect x="33" y="32" width="54" height="34" rx="11" fill="#0F172A" />

        {/* Glowing cyan eyes */}
        {mood === "happy" || mood === "celebrate" ? (
          <>
            <path
              d="M 41,47 Q 47,39 53,47"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M 67,47 Q 73,39 79,47"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </>
        ) : mood === "oops" ? (
          <>
            <circle cx="47" cy="45" r="5" fill="#38BDF8" />
            <ellipse cx="73" cy="46" rx="5" ry="3.2" fill="#38BDF8" />
          </>
        ) : (
          <>
            <ellipse cx="47" cy="45" rx="4.8" ry="6" fill="#38BDF8" />
            <ellipse cx="73" cy="45" rx="4.8" ry="6" fill="#38BDF8" />
          </>
        )}

        {/* Expression mouth */}
        {mood === "happy" || mood === "celebrate" ? (
          <path
            d="M 50,55 Q 60,63 70,55"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        ) : mood === "oops" ? (
          <path
            d="M 51,58 Q 60,52 69,58"
            fill="none"
            stroke="#FBBF24"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M 52,56 Q 60,59 68,56"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="3"
            strokeLinecap="round"
          />
        )}

        {/* Yellow Hard Hat */}
        <path
          d="M 24,30 C 26,10 42,4 60,4 C 78,4 94,10 96,30 Z"
          fill={`url(#${uid}-hat)`}
        />
        <rect x="20" y="26" width="80" height="8" rx="4" fill="#FACC15" />
        {/* Hard hat gear emblem */}
        <circle cx="60" cy="17" r="6.5" fill="#92400E" />
        <circle cx="60" cy="17" r="2.6" fill="#FEF08A" />
      </g>
    </svg>
  );
};
