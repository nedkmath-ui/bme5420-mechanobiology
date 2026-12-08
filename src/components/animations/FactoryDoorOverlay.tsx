import React from "react";

export type FactoryDoorPhase = "open" | "closing" | "closed" | "opening";
export type FactoryDoorMode = "launch" | "reset";

interface FactoryDoorOverlayProps {
  phase: FactoryDoorPhase;
  mode: FactoryDoorMode;
}

const MARQUEE_LED_XS = [44, 92, 140, 188, 236, 284, 332, 380, 418];

/**
 * Full-viewport industrial corrugated roll-up shutter door with an illuminated
 * FOCAL FACTORY marquee plaque and dual counter-rotating gear "O" loader.
 */
export const FactoryDoorOverlay: React.FC<FactoryDoorOverlayProps> = ({
  phase,
  mode,
}) => {
  const uid = React.useId().replace(/:/g, "");

  if (phase === "open") {
    return null;
  }

  const statusLabel =
    mode === "reset" ? "RESETTING BENCH..." : "STARTING WORKSHOP...";

  return (
    <div
      className="factory-door-overlay"
      role="status"
      aria-live="polite"
      aria-label={
        mode === "reset"
          ? "Resetting Focal Factory workbench"
          : "Loading Focal Factory workshop"
      }
    >
      <div className={`factory-door-panel is-${phase}`}>
        {/* Vertical brass-and-iron shutter guide channels */}
        <div className="factory-door-track-left" aria-hidden="true" />
        <div className="factory-door-track-right" aria-hidden="true" />

        {/* Illuminated Marquee FOCAL FACTORY Sign */}
        <div className="factory-sign-cluster">
          <svg
            viewBox="0 0 460 220"
            className="factory-sign-svg"
            role="img"
            aria-label="Focal Factory"
          >
            <defs>
              <linearGradient id={`${uid}-plate`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FDE047" />
                <stop offset="42%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#C26A06" />
              </linearGradient>
              <linearGradient id={`${uid}-cream`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="68%" stopColor="#FEF3C7" />
                <stop offset="100%" stopColor="#FDE68A" />
              </linearGradient>
              <linearGradient id={`${uid}-gear`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FEF08A" />
                <stop offset="55%" stopColor="#FACC15" />
                <stop offset="100%" stopColor="#D97706" />
              </linearGradient>
              <linearGradient id={`${uid}-bolt`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#E2E8F0" />
                <stop offset="100%" stopColor="#64748B" />
              </linearGradient>
            </defs>

            {/* Illuminated Marquee Housing & Chasing Cyan Indicator Bulbs */}
            <g>
              <rect
                x="6"
                y="6"
                width="448"
                height="206"
                rx="28"
                fill="#0B1929"
                stroke="#38BDF8"
                strokeWidth="2.5"
                opacity="0.97"
              />
              <rect
                x="13"
                y="13"
                width="434"
                height="192"
                rx="22"
                fill="none"
                stroke="#1E3A5F"
                strokeWidth="2"
              />
              {/* Top chasing cyan LEDs */}
              {MARQUEE_LED_XS.map((cx, idx) => (
                <circle
                  key={`top-${cx}`}
                  className="factory-marquee-led"
                  style={{ animationDelay: `${(idx * 0.12).toFixed(2)}s` }}
                  cx={cx}
                  cy={18}
                  r={4.3}
                />
              ))}
              {/* Bottom chasing cyan LEDs (reverse wave) */}
              {MARQUEE_LED_XS.map((cx, idx) => (
                <circle
                  key={`bot-${cx}`}
                  className="factory-marquee-led"
                  style={{
                    animationDelay: `${((MARQUEE_LED_XS.length - 1 - idx) * 0.12).toFixed(2)}s`,
                  }}
                  cx={cx}
                  cy={200}
                  r={4.3}
                />
              ))}
            </g>

            {/* Beveled Golden-Amber Industrial Plaque */}
            <g>
              {/* Dark navy extruded backplate */}
              <path
                d="M 38,32 L 422,32 L 436,46 L 436,174 L 422,190 L 38,190 L 24,174 L 24,46 Z"
                fill="#0F172A"
                transform="translate(0, 5)"
              />
              {/* Main chamfered plate */}
              <path
                d="M 38,30 L 422,30 L 436,44 L 436,172 L 422,188 L 38,188 L 24,172 L 24,44 Z"
                fill={`url(#${uid}-plate)`}
                stroke="#451A03"
                strokeWidth="5"
                strokeLinejoin="round"
              />
              {/* Inner highlight bezel */}
              <path
                d="M 42,37 L 418,37 L 428,47 L 428,169 L 418,181 L 42,181 L 32,169 L 32,47 Z"
                fill="none"
                stroke="#FEF9C3"
                strokeWidth="2"
                opacity="0.55"
              />
              {/* Subtle vertical seam grooves */}
              <line
                x1="56"
                y1="42"
                x2="56"
                y2="176"
                stroke="#92400E"
                strokeWidth="1.5"
                opacity="0.32"
              />
              <line
                x1="404"
                y1="42"
                x2="404"
                y2="176"
                stroke="#92400E"
                strokeWidth="1.5"
                opacity="0.32"
              />

              {/* 4 Metallic Corner Bolts */}
              {[
                { cx: 44, cy: 49 },
                { cx: 416, cy: 49 },
                { cx: 44, cy: 169 },
                { cx: 416, cy: 169 },
              ].map(({ cx, cy }) => (
                <g key={`${cx}-${cy}`}>
                  <circle
                    cx={cx}
                    cy={cy}
                    r={7.5}
                    fill={`url(#${uid}-bolt)`}
                    stroke="#1E293B"
                    strokeWidth="2"
                  />
                  <line
                    x1={cx - 4}
                    y1={cy}
                    x2={cx + 4}
                    y2={cy}
                    stroke="#334155"
                    strokeWidth="2"
                  />
                </g>
              ))}

              {/* TOP ROW: F [SPINNING DOUBLE GEAR O] CAL */}
              <text
                x="122"
                y="97"
                textAnchor="middle"
                fontFamily="'Avenir Next', 'Nunito', 'Segoe UI', system-ui, sans-serif"
                fontSize="68"
                fontWeight="900"
                fill={`url(#${uid}-cream)`}
                stroke="#0F172A"
                strokeWidth="12"
                strokeLinejoin="round"
                paintOrder="stroke"
              >
                F
              </text>
              <text
                x="296"
                y="97"
                textAnchor="middle"
                fontFamily="'Avenir Next', 'Nunito', 'Segoe UI', system-ui, sans-serif"
                fontSize="68"
                fontWeight="900"
                letterSpacing="1"
                fill={`url(#${uid}-cream)`}
                stroke="#0F172A"
                strokeWidth="12"
                strokeLinejoin="round"
                paintOrder="stroke"
              >
                CAL
              </text>

              {/* Counter-Rotating Double Gear "O" */}
              <g transform="translate(5, 0)">
                <circle cx="182" cy="72" r="33" fill="#0F172A" />
                {/* Outer 8-tooth gear spinning clockwise */}
                <g className="factory-gear-outer">
                  <path
                    d="M 176,36 L 188,36 L 190,44 A 28,28 0 0 1 198,47 L 205,42 L 213,50 L 208,57 A 28,28 0 0 1 211,65 L 219,67 L 219,78 L 211,80 A 28,28 0 0 1 208,88 L 213,95 L 205,103 L 198,98 A 28,28 0 0 1 190,101 L 188,109 L 176,109 L 174,101 A 28,28 0 0 1 166,98 L 159,103 L 151,95 L 156,88 A 28,28 0 0 1 153,80 L 145,78 L 145,67 L 153,65 A 28,28 0 0 1 156,57 L 151,50 L 159,42 L 166,47 A 28,28 0 0 1 174,44 Z"
                    fill={`url(#${uid}-gear)`}
                    stroke="#0F172A"
                    strokeWidth="3.2"
                    strokeLinejoin="round"
                  />
                  <circle cx="182" cy="72" r="18" fill="#0F172A" />
                </g>
                {/* Inner 6-tooth hub counter-spinning */}
                <g className="factory-gear-inner">
                  <path
                    d="M 179,56 L 185,56 L 186,61 A 11,11 0 0 1 191,63 L 195,61 L 198,66 L 194,69 A 11,11 0 0 1 194,75 L 198,78 L 195,83 L 191,81 A 11,11 0 0 1 186,83 L 185,88 L 179,88 L 178,83 A 11,11 0 0 1 173,81 L 169,83 L 166,78 L 170,75 A 11,11 0 0 1 170,69 L 166,66 L 169,61 L 173,63 A 11,11 0 0 1 178,61 Z"
                    fill="#FBBF24"
                    stroke="#451A03"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                  <circle cx="182" cy="72" r="6" fill="#0F172A" />
                  <circle cx="182" cy="72" r="2.7" fill="#38BDF8" />
                </g>
              </g>

              {/* BOTTOM ROW: FACTORY */}
              <text
                x="230"
                y="166"
                textAnchor="middle"
                fontFamily="'Avenir Next', 'Nunito', 'Segoe UI', system-ui, sans-serif"
                fontSize="72"
                fontWeight="900"
                letterSpacing="1.5"
                fill={`url(#${uid}-cream)`}
                stroke="#0F172A"
                strokeWidth="13"
                strokeLinejoin="round"
                paintOrder="stroke"
              >
                FACTORY
              </text>
            </g>
          </svg>

          {/* Glowing Cyan Loading Status Capsule */}
          <div className="factory-door-status">
            <span className="factory-door-status-dot" aria-hidden="true" />
            <span>{statusLabel}</span>
          </div>
        </div>

        {/* Bottom Hazard Bumper Bar & Brass Pull Handle */}
        <div className="factory-door-bumper" aria-hidden="true">
          <div className="factory-door-handle" />
        </div>
      </div>
    </div>
  );
};
