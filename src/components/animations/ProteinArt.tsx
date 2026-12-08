import React from "react";
import { ComponentId, TensionPhase } from "../../data/focalAdhesion";

interface ProteinArtProps {
  id: ComponentId;
  /** Unique prefix so SVG gradient IDs never collide between Tray & Stage */
  idPrefix: string;
  /** Current phase of the choreographed Tension animation */
  tensionPhase?: TensionPhase;
  /** True when Src is placed on the stage (enables phosphorylation on targets) */
  srcPlaced?: boolean;
}

/**
 * Clean flat-geometric (Kurzgesagt / BioRender) vector artwork for each of
 * the 10 focal adhesion components, preserving Slide 4's distinctive silhouettes.
 */
export const ProteinArt: React.FC<ProteinArtProps> = ({
  id,
  idPrefix,
  tensionPhase = "off",
  srcPlaced = false,
}) => {
  const g = (suffix: string) => `${idPrefix}-${id}-${suffix}`;
  const isUnfolded =
    tensionPhase === "unfold" ||
    tensionPhase === "dock" ||
    tensionPhase === "phosphorylate" ||
    tensionPhase === "steady";
  const isVinculinDocked =
    tensionPhase === "dock" ||
    tensionPhase === "phosphorylate" ||
    tensionPhase === "steady";
  const isCasPhosphorylated =
    srcPlaced &&
    (tensionPhase === "phosphorylate" || tensionPhase === "steady");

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
          {/* Short cytoplasmic stub + transmembrane stalk + globular ECM head (~0.96x integrin span) */}
          <path
            d="M -6,-68 C -11,-54 -13,-34 -12,-10 L -14,34 C -24,48 -28,68 -16,80 C -4,90 12,82 10,64 C 8,48 6,34 6,12 L 8,-26 C 9,-46 10,-58 6,-68 C 3,-72 -3,-72 -6,-68 Z"
            fill={`url(#${g("main")})`}
          />
          {/* Subtle inner flat geometric highlight */}
          <path
            d="M -5,-58 C -9,-38 -9,4 -8,34 C -15,48 -17,64 -10,72"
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
          {/* Extended curved cytoplasmic NPxY docking shelf (recruiting Talin + Paxillin) + transmembrane + head (1.0x reference span ~162px) */}
          <path
            d="M -8,-80 C -14,-66 -10,-38 -8,-12 L -7,28 C -10,48 -12,68 -2,80 C 12,90 28,78 24,58 C 20,44 13,34 13,10 L 14,-28 C 14,-44 16,-56 26,-62 C 34,-66 42,-66 46,-70 C 50,-75 46,-82 38,-82 C 26,-81 18,-78 10,-80 C 4,-84 -4,-84 -8,-80 Z"
            fill={`url(#${g("main")})`}
          />
          <path
            d="M 4,-68 C 8,-36 7,4 8,36 C 14,50 16,64 10,72"
            fill="none"
            stroke="#FAE8FF"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.55"
          />
          {/* Subtle highlight along the extended NPxY cytoplasmic docking shelf */}
          <path
            d="M 10,-74 C 20,-75 30,-75 39,-74"
            fill="none"
            stroke="#FAE8FF"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.6"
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
          {/* Gentle curved multi-domain LD/LIM scaffold ribbon (~0.38x integrin span = ~62px wide) */}
          <ellipse cx="0" cy="4" rx="28" ry="8.5" fill={`url(#${g("main")})`} />
          <circle cx="-21" cy="3" r="10.5" fill={`url(#${g("main")})`} />
          <circle cx="-7" cy="-3" r="12.5" fill={`url(#${g("main")})`} />
          <circle cx="9" cy="-4" r="12" fill={`url(#${g("main")})`} />
          <circle cx="22" cy="1" r="10" fill={`url(#${g("main")})`} />
          <circle cx="-18" cy="0" r="3.5" fill="#FFE4E6" opacity="0.55" />
          <circle cx="-6" cy="-7" r="4.2" fill="#FFE4E6" opacity="0.55" />
          <circle cx="10" cy="-7" r="4" fill="#FFE4E6" opacity="0.52" />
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
          {/* Catalytic active-site glow facing p130Cas/Vinculin */}
          <circle
            cx="11"
            cy="1"
            r={
              tensionPhase === "dock" || tensionPhase === "phosphorylate"
                ? 6
                : 4.5
            }
            fill="#FEF08A"
            opacity="0.92"
          />
          <circle cx="-11" cy="-1" r="3.5" fill="#ECFDF5" opacity="0.6" />
        </g>
      );

    case "talin":
      return (
        <g>
          <defs>
            <linearGradient id={g("main")} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="48%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
            <linearGradient id={g("core")} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="50%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
          </defs>

          {/* Soft organic polypeptide stalk revealed smoothly between bundles as Talin stretches */}
          <path
            d={
              isUnfolded
                ? "M -7,-94 C -10,-48 -10,48 -7,94 C -2,102 6,102 7,94 C 6,56 7,26 6,2 C 7,-24 6,-56 7,-94 C 5,-102 -3,-102 -7,-94 Z"
                : "M -7,-62 C -10,-28 -10,28 -7,62 C -2,68 6,68 7,62 C 8,28 8,-28 7,-62 C 5,-68 -3,-68 -7,-62 Z"
            }
            fill={`url(#${g("core")})`}
            className="talin-part-morph"
          />

          {/* Subtle warm curved binding-pocket sheen nested organically between the stretched bundles */}
          <g
            className="talin-sockets-reveal"
            style={{
              opacity: isUnfolded ? 0.92 : 0,
              transform: isUnfolded ? "scale(1)" : "scale(0.55)",
              transformOrigin: "8px -18px",
            }}
          >
            <path
              d="M 8,-56 C 2,-49 2,-37 8,-30"
              fill="none"
              stroke="#FEF3C7"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M 8,-9 C 2,-2 2,10 8,17"
              fill="none"
              stroke="#FEF3C7"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          </g>

          {/* 4 Soft Organic Rounded Golden Bundles (Kurzgesagt style): compact at rest, uncoiling apart under tension */}
          <g
            className="talin-part-morph"
            style={{
              transform: isUnfolded ? "translateY(-22px)" : "translateY(0px)",
            }}
          >
            <ellipse cx="1" cy="-58" rx="16" ry="23" fill={`url(#${g("main")})`} />
            <ellipse cx="2" cy="-62" rx="8.5" ry="13" fill="#FEF3C7" opacity="0.46" />
          </g>

          <g
            className="talin-part-morph"
            style={{
              transform: isUnfolded ? "translateY(-3px)" : "translateY(0px)",
            }}
          >
            <ellipse cx="3" cy="-20" rx="15.5" ry="22" fill={`url(#${g("main")})`} />
            <ellipse cx="4" cy="-23" rx="8" ry="12" fill="#FEF3C7" opacity="0.38" />
          </g>

          <g
            className="talin-part-morph"
            style={{
              transform: isUnfolded ? "translateY(19px)" : "translateY(0px)",
            }}
          >
            <ellipse cx="2" cy="18" rx="15.5" ry="22" fill={`url(#${g("main")})`} />
            <ellipse cx="3" cy="15" rx="8" ry="12" fill="#FEF3C7" opacity="0.38" />
          </g>

          <g
            className="talin-part-morph"
            style={{
              transform: isUnfolded ? "translateY(30px)" : "translateY(0px)",
            }}
          >
            <ellipse cx="4" cy="54" rx="16" ry="23" fill={`url(#${g("main")})`} />
            <ellipse cx="5" cy="52" rx="8" ry="12" fill="#FEF3C7" opacity="0.45" />
          </g>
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
          {/* Authentic soft bubbly Kurzgesagt teal globular clamp (nestles naturally into Talin's unfolded contour) */}
          <circle cx="-2" cy="-42" r="18" fill={`url(#${g("main")})`} />
          <circle cx="11" cy="-14" r="17.5" fill={`url(#${g("main")})`} />
          <circle cx="-9" cy="-20" r="12" fill={`url(#${g("main")})`} />
          <circle cx="10" cy="15" r="17" fill={`url(#${g("main")})`} />
          <circle cx="-10" cy="19" r="12" fill={`url(#${g("main")})`} />
          <circle cx="-1" cy="43" r="16.5" fill={`url(#${g("main")})`} />
          {/* Soft Kurzgesagt specular highlights */}
          <circle cx="-4" cy="-46" r="5.5" fill="#CCFBF1" opacity="0.6" />
          <circle cx="13" cy="-17" r="5" fill="#CCFBF1" opacity="0.45" />
          <circle cx="-2" cy="40" r="4.8" fill="#CCFBF1" opacity="0.45" />
          {/* Calm P tag if Src phosphorylated Vinculin during docking */}
          {srcPlaced && isVinculinDocked && (
            <g transform="translate(22, 6)" className="phospho-tag-pop">
              <circle
                cx="0"
                cy="0"
                r="8.5"
                fill="#FACC15"
                stroke="#78350F"
                strokeWidth="1.8"
              />
              <text
                x="0"
                y="3.5"
                textAnchor="middle"
                fill="#451A03"
                fontSize="10"
                fontWeight="900"
              >
                P
              </text>
            </g>
          )}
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
            <linearGradient id={g("ribbon")} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="50%" stopColor="#C4B5FD" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          {/* Central flexible substrate domain (coiled/tucked at rest, unspools cleanly between the 2 globular ends under tension) */}
          <path
            d={
              isUnfolded
                ? "M -30,0 C -18,-6 -8,6 0,0 C 8,-6 18,6 30,0"
                : "M -14,0 C -8,-10 -2,10 0,0 C 2,-10 8,10 14,0"
            }
            fill="none"
            stroke={`url(#${g("ribbon")})`}
            strokeWidth={isUnfolded ? "10" : "12"}
            strokeLinecap="round"
            className="talin-part-morph"
          />
          {/* Left N-terminal SH3 globular domain (pulls outward when stretched) */}
          <g
            className="talin-part-morph"
            style={{
              transform: isUnfolded ? "translateX(-15px)" : "translateX(0px)",
            }}
          >
            <circle cx="-17" cy="0" r="14.5" fill={`url(#${g("main")})`} />
            <circle cx="-19" cy="-4" r="4.5" fill="#EDE9FE" opacity="0.58" />
          </g>
          {/* Right C-terminal CCH / Src-binding globular domain (pulls outward when stretched) */}
          <g
            className="talin-part-morph"
            style={{
              transform: isUnfolded ? "translateX(15px)" : "translateX(0px)",
            }}
          >
            <circle cx="17" cy="0" r="14.5" fill={`url(#${g("main")})`} />
            <circle cx="15" cy="-4" r="4.5" fill="#EDE9FE" opacity="0.58" />
          </g>
          {/* Exposed tyrosine sites along the unspooled substrate domain */}
          {isCasPhosphorylated ? (
            <g className="phospho-tag-pop">
              {[
                { cx: -14, cy: -1 },
                { cx: 0, cy: 1 },
                { cx: 14, cy: -1 },
              ].map((pt, idx) => (
                <g key={idx} transform={`translate(${pt.cx}, ${pt.cy})`}>
                  <circle
                    cx="0"
                    cy="0"
                    r="7.2"
                    fill="#FACC15"
                    stroke="#78350F"
                    strokeWidth="1.6"
                  />
                  <text
                    x="0"
                    y="3.1"
                    textAnchor="middle"
                    fill="#451A03"
                    fontSize="9"
                    fontWeight="900"
                  >
                    P
                  </text>
                </g>
              ))}
            </g>
          ) : isUnfolded ? (
            <g>
              <circle
                cx="-14"
                cy="-1"
                r="3.8"
                fill="#2E1065"
                stroke="#EDE9FE"
                strokeWidth="1.6"
              />
              <circle
                cx="0"
                cy="1"
                r="3.8"
                fill="#2E1065"
                stroke="#EDE9FE"
                strokeWidth="1.6"
              />
              <circle
                cx="14"
                cy="-1"
                r="3.8"
                fill="#2E1065"
                stroke="#EDE9FE"
                strokeWidth="1.6"
              />
            </g>
          ) : (
            /* Compact folded center cluster at rest */
            <circle cx="0" cy="0" r="11" fill={`url(#${g("main")})`} opacity="0.95" />
          )}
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
