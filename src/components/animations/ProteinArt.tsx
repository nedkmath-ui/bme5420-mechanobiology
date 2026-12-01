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
          {/* Multi-lobed scaffold cluster */}
          <circle cx="-22" cy="4" r="18" fill={`url(#${g("main")})`} />
          <circle cx="2" cy="-8" r="20" fill={`url(#${g("main")})`} />
          <circle cx="24" cy="4" r="17" fill={`url(#${g("main")})`} />
          <ellipse cx="0" cy="8" rx="34" ry="14" fill={`url(#${g("main")})`} />
          <circle cx="-18" cy="-2" r="6" fill="#FFE4E6" opacity="0.55" />
          <circle cx="4" cy="-14" r="7" fill="#FFE4E6" opacity="0.55" />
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
          {/* Bilobed kinase + FERM/FAT domains */}
          <circle cx="-20" cy="4" r="17" fill={`url(#${g("main")})`} />
          <circle cx="4" cy="-9" r="21" fill={`url(#${g("main")})`} />
          <circle cx="25" cy="5" r="16" fill={`url(#${g("main")})`} />
          <ellipse cx="2" cy="8" rx="32" ry="13" fill={`url(#${g("main")})`} />
          {/* Kinase glow dot */}
          <circle cx="4" cy="-13" r="6.5" fill="#FFEDD5" opacity="0.65" />
          <circle cx="22" cy="1" r="4.5" fill="#FFEDD5" opacity="0.45" />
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
          {/* Segmented golden mechanosensitive rod spanning beta-integrin to F-actin */}
          <path
            d="M 2,-88 C -18,-86 -20,-62 -8,-46 C 4,-32 -16,-14 -8,8 C -1,28 -16,48 -6,70 C 0,84 14,90 20,76 C 24,60 12,42 18,22 C 25,0 10,-16 18,-36 C 26,-56 18,-88 2,-88 Z"
            fill={`url(#${g("main")})`}
          />
          {/* Segmented rod bundle highlights */}
          <ellipse
            cx="4"
            cy="-64"
            rx="11"
            ry="15"
            fill="#FEF3C7"
            opacity="0.45"
          />
          <ellipse
            cx="5"
            cy="-20"
            rx="10"
            ry="15"
            fill="#FEF3C7"
            opacity="0.38"
          />
          <ellipse
            cx="5"
            cy="26"
            rx="10"
            ry="16"
            fill="#FEF3C7"
            opacity="0.38"
          />
          <ellipse
            cx="6"
            cy="66"
            rx="9"
            ry="12"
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
          {/* Curved molecular clamp bridging Talin and F-actin */}
          <circle cx="0" cy="-28" r="19" fill={`url(#${g("main")})`} />
          <circle cx="14" cy="-2" r="18" fill={`url(#${g("main")})`} />
          <circle cx="4" cy="24" r="17" fill={`url(#${g("main")})`} />
          <circle cx="-12" cy="8" r="12" fill={`url(#${g("main")})`} />
          <circle cx="-2" cy="-32" r="6" fill="#CCFBF1" opacity="0.6" />
          <circle cx="16" cy="-4" r="5.5" fill="#CCFBF1" opacity="0.45" />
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
            x="-34"
            y="-20"
            width="68"
            height="40"
            rx="18"
            fill={`url(#${g("main")})`}
          />
          {/* Accordion substrate-domain pleats + phosphorylation sites */}
          <path
            d="M -22,-10 L -11,10 L 0,-10 L 11,10 L 22,-10"
            fill="none"
            stroke="#FDE68A"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="-11" cy="10" r="3.8" fill="#FEF08A" />
          <circle cx="0" cy="-10" r="3.8" fill="#FEF08A" />
          <circle cx="11" cy="10" r="3.8" fill="#FEF08A" />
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
          {/* Triple-LIM actin-associated cluster */}
          <circle cx="-18" cy="2" r="18" fill={`url(#${g("main")})`} />
          <circle cx="10" cy="-12" r="19" fill={`url(#${g("main")})`} />
          <circle cx="16" cy="12" r="16" fill={`url(#${g("main")})`} />
          <circle cx="-18" cy="-2" r="6" fill="#F3E8FF" opacity="0.55" />
          <circle cx="10" cy="-17" r="6" fill="#F3E8FF" opacity="0.55" />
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
          {/* Tetrameric actin polymerase cluster */}
          <circle cx="-14" cy="-10" r="18" fill={`url(#${g("main")})`} />
          <circle cx="14" cy="-6" r="18" fill={`url(#${g("main")})`} />
          <circle cx="18" cy="14" r="15" fill={`url(#${g("main")})`} />
          <circle cx="-10" cy="14" r="16" fill={`url(#${g("main")})`} />
          <circle cx="-16" cy="-14" r="5.5" fill="#ECFCCB" opacity="0.65" />
          <circle cx="15" cy="-10" r="5.5" fill="#ECFCCB" opacity="0.55" />
        </g>
      );
  }
};
