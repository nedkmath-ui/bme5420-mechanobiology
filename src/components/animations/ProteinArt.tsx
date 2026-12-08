import React from "react";
import { ComponentId } from "../../data/focalAdhesion";

interface ProteinArtProps {
  id: ComponentId;
  /** Unique prefix so SVG gradient IDs never collide between Tray & Stage */
  idPrefix: string;
}

/**
 * Clean flat-geometric (Kurzgesagt / BioRender) vector artwork for each of
 * the 9 focal adhesion components, preserving Slide 4's distinctive silhouettes.
 */
export const ProteinArt: React.FC<ProteinArtProps> = ({ id, idPrefix }) => {
  const g = (suffix: string) => `${idPrefix}-${id}-${suffix}`;

  switch (id) {
    case "alpha-integrin":
      return (
        <g>
          <defs>
            <linearGradient id={g("main")} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7DD3FC" />
              <stop offset="55%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
          </defs>
          {/* Cytoplasmic tail + transmembrane stalk + globular ECM head */}
          <path
            d="M -6,-72 C -14,-56 -16,-34 -13,-10 L -14,34 C -24,48 -28,68 -16,80 C -4,90 12,82 10,64 C 8,48 6,34 6,12 L 8,-26 C 10,-48 12,-62 6,-72 Z"
            fill={`url(#${g("main")})`}
          />
          {/* Subtle inner flat geometric highlight */}
          <path
            d="M -6,-62 C -10,-40 -9,4 -8,34 C -15,48 -17,64 -10,72"
            fill="none"
            stroke="#E0F2FE"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.55"
          />
          <circle cx="-6" cy="64" r="7" fill="#BAE6FD" opacity="0.45" />
        </g>
      );

    case "beta-integrin":
      return (
        <g>
          <defs>
            <linearGradient id={g("main")} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5D0FE" />
              <stop offset="50%" stopColor="#E879F9" />
              <stop offset="100%" stopColor="#A21CAF" />
            </linearGradient>
          </defs>
          {/* Long cytoplasmic NPxY tail reaching to Talin + transmembrane + head */}
          <path
            d="M -8,-78 C -14,-64 -10,-38 -8,-12 L -7,28 C -10,48 -12,68 -2,80 C 12,90 28,78 24,58 C 20,44 13,34 13,10 L 14,-28 C 16,-50 18,-68 6,-78 Z"
            fill={`url(#${g("main")})`}
          />
          <path
            d="M 4,-66 C 8,-36 7,4 8,36 C 14,50 16,64 10,72"
            fill="none"
            stroke="#FAE8FF"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.55"
          />
          <circle cx="8" cy="64" r="7" fill="#F5D0FE" opacity="0.45" />
        </g>
      );

    case "paxillin":
      return (
        <g>
          <defs>
            <linearGradient id={g("main")} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FDA4AF" />
              <stop offset="55%" stopColor="#FB7185" />
              <stop offset="100%" stopColor="#E11D48" />
            </linearGradient>
          </defs>
          {/* Multi-lobed scaffold cluster (~0.38x integrin span) */}
          <circle cx="-18" cy="3" r="13" fill={`url(#${g("main")})`} />
          <circle cx="1" cy="-6" r="15" fill={`url(#${g("main")})`} />
          <circle cx="19" cy="3" r="13" fill={`url(#${g("main")})`} />
          <ellipse cx="0" cy="6" rx="26" ry="10" fill={`url(#${g("main")})`} />
          <circle cx="-14" cy="-1" r="4.5" fill="#FFE4E6" opacity="0.55" />
          <circle cx="3" cy="-10" r="5" fill="#FFE4E6" opacity="0.55" />
        </g>
      );

    case "fak":
      return (
        <g>
          <defs>
            <linearGradient id={g("main")} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FED7AA" />
              <stop offset="50%" stopColor="#FB923C" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
          </defs>
          {/* Compact FERM + kinase + FAT core (~0.25-0.28x integrin) */}
          <circle cx="-11" cy="3" r="12" fill={`url(#${g("main")})`} />
          <circle cx="3" cy="-6" r="14" fill={`url(#${g("main")})`} />
          <circle cx="15" cy="4" r="11" fill={`url(#${g("main")})`} />
          <ellipse cx="2" cy="6" rx="20" ry="9" fill={`url(#${g("main")})`} />
          {/* Y397 autophosphorylation docking highlight for Src SH2 */}
          <circle cx="15" cy="-2" r="4.5" fill="#FEF08A" opacity="0.9" />
          <circle cx="2" cy="-10" r="4" fill="#FFEDD5" opacity="0.6" />
        </g>
      );

    case "src":
      return (
        <g>
          <defs>
            <linearGradient id={g("main")} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#A7F3D0" />
              <stop offset="50%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
          </defs>
          {/* Short N-terminal myristoylated SH4 membrane-facing anchor */}
          <path
            d="M -6,14 C -8,20 -4,22 0,22"
            fill="none"
            stroke="#6EE7B7"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.85"
          />
          {/* Compact SH2 + SH3 + SH1 catalytic kinase module (~0.25x integrin, PDB 1FMK) */}
          <circle cx="-11" cy="2" r="10.5" fill={`url(#${g("main")})`} />
          <circle cx="0" cy="-9" r="10" fill={`url(#${g("main")})`} />
          <circle cx="10" cy="4" r="12.5" fill={`url(#${g("main")})`} />
          {/* Catalytic active-site glow facing p130Cas/Paxillin */}
          <circle cx="11" cy="1" r="4.5" fill="#FEF08A" opacity="0.85" />
          <circle cx="-11" cy="-1" r="3.5" fill="#ECFDF5" opacity="0.6" />
        </g>
      );

    case "talin":
      return (
        <g>
          <defs>
            <linearGradient id={g("main")} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="45%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          {/* Segmented golden mechanosensitive rod (~1.25x integrin = ~200px) */}
          <path
            d="M 2,-100 C -18,-98 -20,-70 -8,-52 C 4,-36 -16,-16 -8,10 C -1,32 -16,54 -6,80 C 0,96 14,102 20,86 C 24,68 12,48 18,24 C 25,0 10,-18 18,-42 C 26,-64 18,-100 2,-100 Z"
            fill={`url(#${g("main")})`}
          />
          {/* Segmented rod bundle highlights */}
          <ellipse
            cx="4"
            cy="-72"
            rx="11"
            ry="17"
            fill="#FEF3C7"
            opacity="0.45"
          />
          <ellipse
            cx="5"
            cy="-22"
            rx="10"
            ry="17"
            fill="#FEF3C7"
            opacity="0.38"
          />
          <ellipse
            cx="5"
            cy="30"
            rx="10"
            ry="18"
            fill="#FEF3C7"
            opacity="0.38"
          />
          <ellipse
            cx="6"
            cy="76"
            rx="9"
            ry="13"
            fill="#FEF3C7"
            opacity="0.45"
          />
        </g>
      );

    case "vinculin":
      return (
        <g>
          <defs>
            <linearGradient id={g("main")} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#99F6E4" />
              <stop offset="50%" stopColor="#2DD4BF" />
              <stop offset="100%" stopColor="#0F766E" />
            </linearGradient>
          </defs>
          {/* Extended molecular clamp bridging Talin and F-actin (~0.75x integrin = ~120px) */}
          <circle cx="-2" cy="-42" r="18" fill={`url(#${g("main")})`} />
          <circle cx="12" cy="-14" r="18" fill={`url(#${g("main")})`} />
          <circle cx="10" cy="16" r="17" fill={`url(#${g("main")})`} />
          <circle cx="-2" cy="43" r="17" fill={`url(#${g("main")})`} />
          <circle cx="-13" cy="14" r="11" fill={`url(#${g("main")})`} />
          <circle cx="-4" cy="-46" r="5.5" fill="#CCFBF1" opacity="0.6" />
          <circle cx="14" cy="-16" r="5" fill="#CCFBF1" opacity="0.45" />
          <circle cx="-3" cy="40" r="5" fill="#CCFBF1" opacity="0.45" />
        </g>
      );

    case "p130cas":
      return (
        <g className="mechano-spring">
          <defs>
            <linearGradient id={g("main")} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#DDD6FE" />
              <stop offset="55%" stopColor="#A78BFA" />
              <stop offset="100%" stopColor="#6D28D9" />
            </linearGradient>
          </defs>
          {/* Stretched mechanosensitive accordion/adaptor ribbon */}
          <rect
            x="-36"
            y="-18"
            width="72"
            height="36"
            rx="16"
            fill={`url(#${g("main")})`}
          />
          {/* Accordion substrate-domain pleats + Src phosphorylation sites */}
          <path
            d="M -24,-9 L -12,9 L 0,-9 L 12,9 L 24,-9"
            fill="none"
            stroke="#FDE68A"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="-12" cy="9" r="3.5" fill="#FEF08A" />
          <circle cx="0" cy="-9" r="3.5" fill="#FEF08A" />
          <circle cx="12" cy="9" r="3.5" fill="#FEF08A" />
        </g>
      );

    case "zyxin":
      return (
        <g>
          <defs>
            <linearGradient id={g("main")} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#DDD6FE" />
              <stop offset="50%" stopColor="#A855F7" />
              <stop offset="100%" stopColor="#6B21A8" />
            </linearGradient>
          </defs>
          {/* Compact triple-LIM actin-associated cluster (~0.25x integrin = ~42px) */}
          <circle cx="-11" cy="2" r="12" fill={`url(#${g("main")})`} />
          <circle cx="6" cy="-8" r="13" fill={`url(#${g("main")})`} />
          <circle cx="11" cy="8" r="11" fill={`url(#${g("main")})`} />
          <circle cx="-11" cy="-1" r="4" fill="#F3E8FF" opacity="0.55" />
          <circle cx="6" cy="-11" r="4" fill="#F3E8FF" opacity="0.55" />
        </g>
      );

    case "vasp":
      return (
        <g>
          <defs>
            <linearGradient id={g("main")} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#D9F99D" />
              <stop offset="50%" stopColor="#A3E635" />
              <stop offset="100%" stopColor="#4D7C0F" />
            </linearGradient>
          </defs>
          {/* Tetrameric actin polymerase cluster (~0.30x integrin = ~48px) */}
          <circle cx="-11" cy="-8" r="14" fill={`url(#${g("main")})`} />
          <circle cx="11" cy="-5" r="14" fill={`url(#${g("main")})`} />
          <circle cx="14" cy="11" r="12" fill={`url(#${g("main")})`} />
          <circle cx="-8" cy="11" r="13" fill={`url(#${g("main")})`} />
          <circle cx="-12" cy="-11" r="4.5" fill="#ECFCCB" opacity="0.65" />
          <circle cx="12" cy="-8" r="4.5" fill="#ECFCCB" opacity="0.55" />
        </g>
      );
  }
};
