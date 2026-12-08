import React from "react";
import {
  COMPONENT_BY_ID,
  ComponentId,
  DOCKED_GEOMETRY,
  LAYERS,
  SLOT_GEOMETRY,
  STAGE_HEIGHT,
  STAGE_WIDTH,
} from "../../data/focalAdhesion";
import { ComponentQuizProgress } from "../../state/sessionStore";
import { ProteinArt } from "../animations/ProteinArt";

interface FocalAdhesionStageProps {
  placedIds: ComponentId[];
  quizProgress: Record<ComponentId, ComponentQuizProgress>;
  selectedComponentId: ComponentId | null;
  draggingComponentId: ComponentId | null;
  showLayerHints: boolean;
  explodedView: boolean;
  shakingSlotId: ComponentId | null;
  recentlyPlacedId: ComponentId | null;
  onAttemptPlace: (componentId: ComponentId, targetSlotId: ComponentId) => void;
  onClickSlotWithoutPart: () => void;
  onInspectPlaced: (componentId: ComponentId) => void;
}

const AMBIENT_BUBBLES = [
  { cx: 110, cy: 195, r: 22, delay: "0s", opacity: 0.1 },
  { cx: 215, cy: 270, r: 14, delay: "1.2s", opacity: 0.14 },
  { cx: 790, cy: 205, r: 26, delay: "0.7s", opacity: 0.09 },
  { cx: 710, cy: 315, r: 16, delay: "2.1s", opacity: 0.13 },
  { cx: 155, cy: 325, r: 11, delay: "1.8s", opacity: 0.12 },
  { cx: 845, cy: 310, r: 18, delay: "0.4s", opacity: 0.1 },
];

const MEMBRANE_LIPID_XS = Array.from({ length: 34 }, (_, idx) => 16 + idx * 28);

export const FocalAdhesionStage: React.FC<FocalAdhesionStageProps> = ({
  placedIds,
  quizProgress,
  selectedComponentId,
  draggingComponentId,
  showLayerHints,
  explodedView,
  shakingSlotId,
  recentlyPlacedId,
  onAttemptPlace,
  onClickSlotWithoutPart,
  onInspectPlaced,
}) => {
  const activeGeometry = explodedView ? SLOT_GEOMETRY : DOCKED_GEOMETRY;
  const [hoveredSlotId, setHoveredSlotId] = React.useState<ComponentId | null>(
    null
  );
  const [hoveredLayerId, setHoveredLayerId] = React.useState<string | null>(
    null
  );

  const activeCandidateId = draggingComponentId ?? selectedComponentId;
  const placedSet = new Set(placedIds);

  const handleDropOnSlot = (
    e: React.DragEvent<SVGGElement>,
    targetSlotId: ComponentId
  ) => {
    e.preventDefault();
    setHoveredSlotId(null);
    const draggedId =
      (e.dataTransfer.getData("text/plain") as ComponentId) ||
      draggingComponentId;
    if (draggedId) {
      onAttemptPlace(draggedId, targetSlotId);
    }
  };

  const handleClickSlot = (targetSlotId: ComponentId) => {
    if (placedSet.has(targetSlotId)) {
      onInspectPlaced(targetSlotId);
      return;
    }
    if (selectedComponentId) {
      onAttemptPlace(selectedComponentId, targetSlotId);
    } else {
      onClickSlotWithoutPart();
    }
  };

  const activeLayerTooltip = LAYERS.find((l) => l.id === hoveredLayerId);

  return (
    <div className="stage-bezel">
      <div className="stage-viewport">
        <svg
          viewBox={`0 0 ${STAGE_WIDTH} ${STAGE_HEIGHT}`}
          preserveAspectRatio="xMidYMid meet"
          className="stage-svg"
          role="img"
          aria-label="Interactive focal adhesion cell diagram"
        >
          <defs>
            {/* Deep Kurzgesagt cytoplasm contrast gradient */}
            <linearGradient id="cyto-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#081C2A" />
              <stop offset="56%" stopColor="#0E3043" />
              <stop offset="100%" stopColor="#0B2235" />
            </linearGradient>

            {/* Extracellular space gradient */}
            <linearGradient id="ecm-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#171638" />
              <stop offset="100%" stopColor="#261C4D" />
            </linearGradient>

            {/* F-actin filament glowing amber gradient */}
            <linearGradient id="actin-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#EA580C" />
              <stop offset="45%" stopColor="#FB923C" />
              <stop offset="80%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>

            {/* Fibronectin violet fiber gradient */}
            <linearGradient id="ecm-fiber" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7C3AED" />
              <stop offset="50%" stopColor="#C084FC" />
              <stop offset="100%" stopColor="#6D28D9" />
            </linearGradient>

            {/* Plasma membrane head gradient */}
            <linearGradient id="lipid-head" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7DD3FC" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>

            <filter id="soft-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* 1. Deep Kurzgesagt Cytoplasm Backdrop */}
          <rect x="0" y="0" width={STAGE_WIDTH} height="410" fill="url(#cyto-bg)" />

          {/* Subtle Kurzgesagt ambient bokeh bubbles */}
          {AMBIENT_BUBBLES.map((b, i) => (
            <circle
              key={i}
              cx={b.cx}
              cy={b.cy}
              r={b.r}
              fill="#38BDF8"
              opacity={b.opacity}
              className="cyto-bubble"
              style={{ animationDelay: b.delay }}
            />
          ))}

          {/* 2. Extracellular Matrix Space */}
          <rect x="0" y="410" width={STAGE_WIDTH} height="210" fill="url(#ecm-bg)" />

          {/* 3. F-Actin Filaments (top flat geometric twisted cables) */}
          <g opacity="0.96">
            <path
              d="M -20,40 Q 220,96 460,88 T 980,44"
              fill="none"
              stroke="url(#actin-grad)"
              strokeWidth="28"
              strokeLinecap="round"
            />
            <path
              d="M -20,76 Q 240,34 480,90 T 980,82"
              fill="none"
              stroke="#F97316"
              strokeWidth="22"
              strokeLinecap="round"
              opacity="0.88"
            />
            <path
              d="M -20,40 Q 220,96 460,88 T 980,44"
              fill="none"
              stroke="#FEF08A"
              strokeWidth="6"
              strokeDasharray="18 22"
              strokeLinecap="round"
              opacity="0.45"
            />
            <path
              d="M -20,76 Q 240,34 480,90 T 980,82"
              fill="none"
              stroke="#FDE68A"
              strokeWidth="4"
              strokeDasharray="14 26"
              strokeLinecap="round"
              opacity="0.38"
            />
          </g>

          {/* 4. Plasma Membrane (clean flat geometric lipid bilayer) */}
          <rect
            x="0"
            y="366"
            width={STAGE_WIDTH}
            height="72"
            fill="#07223B"
            opacity="0.85"
          />
          {MEMBRANE_LIPID_XS.map((x, i) => {
            const isTransmembraneGap = explodedView
              ? x > 386 && x < 502
              : x > 414 && x < 472;
            if (isTransmembraneGap) return null;
            return (
              <g key={i}>
                {/* Hydrophobic tails */}
                <line
                  x1={x - 3}
                  y1="378"
                  x2={x - 3}
                  y2="398"
                  stroke="#38BDF8"
                  strokeWidth="2.2"
                  opacity="0.45"
                />
                <line
                  x1={x + 3}
                  y1="378"
                  x2={x + 3}
                  y2="398"
                  stroke="#38BDF8"
                  strokeWidth="2.2"
                  opacity="0.45"
                />
                <line
                  x1={x - 3}
                  y1="406"
                  x2={x - 3}
                  y2="426"
                  stroke="#38BDF8"
                  strokeWidth="2.2"
                  opacity="0.45"
                />
                <line
                  x1={x + 3}
                  y1="406"
                  x2={x + 3}
                  y2="426"
                  stroke="#38BDF8"
                  strokeWidth="2.2"
                  opacity="0.45"
                />
                {/* Hydrophilic heads */}
                <circle
                  cx={x}
                  cy="370"
                  r="9.5"
                  fill="url(#lipid-head)"
                />
                <circle
                  cx={x}
                  cy="434"
                  r="9.5"
                  fill="url(#lipid-head)"
                />
                <circle cx={x - 2.5} cy="367.5" r="2.6" fill="#E0F2FE" opacity="0.7" />
                <circle cx={x - 2.5} cy="431.5" r="2.6" fill="#E0F2FE" opacity="0.7" />
              </g>
            );
          })}

          {/* 5. Fibronectin (ECM) braided fibers */}
          <g>
            <path
              d="M -20,520 C 160,485 300,555 470,515 C 640,475 790,545 980,508"
              fill="none"
              stroke="url(#ecm-fiber)"
              strokeWidth="24"
              strokeLinecap="round"
              opacity="0.92"
            />
            <path
              d="M -20,565 C 190,598 340,510 500,542 C 670,575 810,505 980,560"
              fill="none"
              stroke="#A855F7"
              strokeWidth="20"
              strokeLinecap="round"
              opacity="0.82"
            />
            <path
              d="M -20,520 C 160,485 300,555 470,515 C 640,475 790,545 980,508"
              fill="none"
              stroke="#E9D5FF"
              strokeWidth="4.5"
              strokeDasharray="18 24"
              strokeLinecap="round"
              opacity="0.45"
            />
          </g>

          {/* 6. Environment Region Pills (Cytoplasm, Plasma membrane, Fibronectin, F-actin) */}
          <g className="env-labels" fontSize="13.5" fontWeight="700">
            <rect
              x="54"
              y="224"
              width="106"
              height="30"
              rx="15"
              fill="#FFFBEB"
              opacity="0.92"
            />
            <text x="107" y="244" textAnchor="middle" fill="#1E293B">
              Cytoplasm
            </text>

            <rect
              x="38"
              y="386"
              width="156"
              height="32"
              rx="15"
              fill="#FFFBEB"
              opacity="0.94"
            />
            <text x="116" y="407" textAnchor="middle" fill="#1E293B">
              Plasma membrane
            </text>

            <rect
              x="44"
              y="526"
              width="148"
              height="34"
              rx="16"
              fill="#FFFBEB"
              opacity="0.94"
            />
            <text x="118" y="548" textAnchor="middle" fill="#1E293B">
              Fibronectin (ECM)
            </text>

            <rect
              x="620"
              y="18"
              width="86"
              height="28"
              rx="14"
              fill="#FFFBEB"
              opacity="0.94"
            />
            <text x="663" y="37" textAnchor="middle" fill="#1E293B">
              F-actin
            </text>
          </g>

          {/* 8. Optional Layer Hints Overlay (Actin Regulatory / Force Transduction / Integrin Signaling) */}
          {showLayerHints && (
            <g className="layer-hints-overlay">
              {/* Soft horizontal layer guide bands */}
              <rect
                x="230"
                y="62"
                width="520"
                height="98"
                rx="14"
                fill="#A3E635"
                opacity="0.06"
                stroke="#A3E635"
                strokeDasharray="6 6"
                strokeOpacity="0.35"
              />
              <rect
                x="230"
                y="174"
                width={explodedView ? 368 : 280}
                height="136"
                rx="14"
                fill="#FBBF24"
                opacity="0.06"
                stroke="#FBBF24"
                strokeDasharray="6 6"
                strokeOpacity="0.35"
              />
              {/* Non-canonical mechanosensitive callout zone for p130Cas (Slide 4) */}
              <rect
                x={explodedView ? 610 : 484}
                y={explodedView ? 174 : 264}
                width={explodedView ? 130 : 96}
                height={explodedView ? 136 : 62}
                rx="14"
                fill="#C4B5FD"
                opacity="0.07"
                stroke="#C4B5FD"
                strokeDasharray="5 5"
                strokeOpacity="0.45"
              />
              <text
                x={explodedView ? 675 : 532}
                y={explodedView ? 298 : 256}
                textAnchor="middle"
                fill="#DDD6FE"
                fontSize="10.5"
                fontWeight="700"
              >
                non-canonical layer
              </text>
              <rect
                x="230"
                y="322"
                width="520"
                height="132"
                rx="14"
                fill="#38BDF8"
                opacity="0.06"
                stroke="#38BDF8"
                strokeDasharray="6 6"
                strokeOpacity="0.35"
              />

              {/* Right-side layer brackets & badges matching Slide 4 */}
              {[
                {
                  id: "actin-regulatory",
                  y1: 66,
                  y2: 156,
                  color: "#A3E635",
                  lines: ["Actin", "Regulatory", "Layer"],
                },
                {
                  id: "force-transduction",
                  y1: 178,
                  y2: 306,
                  color: "#FBBF24",
                  lines: ["Force", "Transduction", "Layer"],
                },
                {
                  id: "integrin-signaling",
                  y1: 326,
                  y2: 450,
                  color: "#38BDF8",
                  lines: ["Integrin", "Signaling", "Layer"],
                },
              ].map((layer) => {
                const midY = (layer.y1 + layer.y2) / 2;
                return (
                  <g
                    key={layer.id}
                    onMouseEnter={() => setHoveredLayerId(layer.id)}
                    onMouseLeave={() => setHoveredLayerId(null)}
                    style={{ cursor: "help" }}
                  >
                    <path
                      d={`M 758,${layer.y1} Q 772,${layer.y1} 772,${midY - 8} L 782,${midY} L 772,${midY + 8} Q 772,${layer.y2} 758,${layer.y2}`}
                      fill="none"
                      stroke={layer.color}
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    <rect
                      x="792"
                      y={midY - 31}
                      width="142"
                      height="62"
                      rx="14"
                      fill="#FFFBEB"
                      stroke={layer.color}
                      strokeWidth="3"
                    />
                    {layer.lines.map((line, li) => (
                      <text
                        key={li}
                        x="863"
                        y={midY - 11 + li * 16}
                        textAnchor="middle"
                        fill="#1E293B"
                        fontSize="13"
                        fontWeight="800"
                      >
                        {line}
                      </text>
                    ))}
                  </g>
                );
              })}
            </g>
          )}

          {/* Subtle dashed tethers linking FAK ↔ Src ↔ p130Cas signaling complex */}
          {explodedView && (
            <g>
              <path
                d="M 570,235 Q 594,218 618,234"
                fill="none"
                stroke="#DDD6FE"
                strokeWidth="2.5"
                strokeDasharray="6 6"
                opacity={placedSet.has("p130cas") ? "0.85" : "0.55"}
              />
              <path
                d="M 598,338 L 635,338"
                fill="none"
                stroke="#6EE7B7"
                strokeWidth="2.5"
                strokeDasharray="5 5"
                opacity={placedSet.has("src") && placedSet.has("fak") ? "0.9" : "0.5"}
              />
              <path
                d="M 668,309 L 668,269"
                fill="none"
                stroke="#6EE7B7"
                strokeWidth="2.5"
                strokeDasharray="5 5"
                opacity={placedSet.has("src") && placedSet.has("p130cas") ? "0.9" : "0.5"}
              />
            </g>
          )}

          {/* 9. Placed Protein Components (rendered behind unplaced slots so slots never hide) */}
          {(
            [
              "alpha-integrin",
              "beta-integrin",
              "talin",
              "paxillin",
              "fak",
              "src",
              "vinculin",
              "p130cas",
              "zyxin",
              "vasp",
            ] as ComponentId[]
          ).map((compId) => {
            if (!placedSet.has(compId)) return null;
            const slot = activeGeometry[compId];
            const comp = COMPONENT_BY_ID[compId];
            const qp = quizProgress[compId];
            const isQuizzed = qp.roleSolved && qp.mcqSolved;
            const isJustPlaced = recentlyPlacedId === compId;

            return (
              <g
                key={compId}
                style={{
                  transform: `translate(${slot.cx}px, ${slot.cy}px)`,
                  transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
                  cursor: "pointer",
                }}
                onDragOver={(e) => {
                  if (activeCandidateId) e.preventDefault();
                }}
                onDrop={(e) => handleDropOnSlot(e, compId)}
                onClick={() => {
                  if (selectedComponentId) {
                    onAttemptPlace(selectedComponentId, compId);
                  } else {
                    onInspectPlaced(compId);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    if (selectedComponentId) {
                      onAttemptPlace(selectedComponentId, compId);
                    } else {
                      onInspectPlaced(compId);
                    }
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`${comp.name} placed — click to open quiz`}
                className="placed-protein"
              >
                <g className={isJustPlaced ? "placed-protein-pop" : ""}>
                  <g
                    filter="url(#soft-glow)"
                    style={{
                      transform: slot.scaleY
                        ? `scale(1.04, ${slot.scaleY})`
                        : "scale(1)",
                      transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  >
                    <ProteinArt id={compId} idPrefix="stage" />
                  </g>
                </g>

                {/* Crisp pill label + completion checkmark */}
                <g
                  style={{
                    transform: `translate(${slot.labelDx}px, ${slot.labelDy}px)`,
                    transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  <rect
                    x="-50"
                    y="-14"
                    width="100"
                    height="28"
                    rx="14"
                    fill="#FFFBEB"
                    stroke={isQuizzed ? "#16A34A" : slot.accentColor}
                    strokeWidth="2.5"
                  />
                  <text
                    x={isQuizzed ? -6 : 0}
                    y="4.5"
                    textAnchor="middle"
                    fill="#0F172A"
                    fontSize="12.5"
                    fontWeight="800"
                  >
                    {comp.shortLabel}
                  </text>
                  {isQuizzed && (
                    <g transform="translate(34, 0)">
                      <circle cx="0" cy="0" r="8" fill="#16A34A" />
                      <path
                        d="M -3.5,0.5 L -1,3 L 4,-2.5"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </g>
                  )}
                  {showLayerHints && comp.mechanosensitive && (
                    <text
                      x="0"
                      y="26"
                      textAnchor="middle"
                      fill="#DDD6FE"
                      fontSize="10.5"
                      fontWeight="700"
                    >
                      mechanosensitive
                    </text>
                  )}
                </g>
              </g>
            );
          })}

          {/* 10. Large Unlabeled Dotted Target Drop Zones (always unobstructed on top) */}
          {(Object.keys(SLOT_GEOMETRY) as ComponentId[]).map((slotId) => {
            if (placedSet.has(slotId)) return null;
            const slot = activeGeometry[slotId];
            const isHovered = hoveredSlotId === slotId;
            const isShaking = shakingSlotId === slotId;
            const canClickPlace = Boolean(selectedComponentId);

            return (
              <g
                key={slotId}
                className={`drop-slot ${
                  activeCandidateId ? "drop-slot-ready" : ""
                } ${isHovered ? "drop-slot-hovered" : ""} ${
                  isShaking ? "drop-slot-shake" : ""
                }`}
                onDragOver={(e) => {
                  e.preventDefault();
                  if (hoveredSlotId !== slotId) setHoveredSlotId(slotId);
                }}
                onDragLeave={() => {
                  if (hoveredSlotId === slotId) setHoveredSlotId(null);
                }}
                onDrop={(e) => handleDropOnSlot(e, slotId)}
                onClick={() => handleClickSlot(slotId)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleClickSlot(slotId);
                  }
                }}
                tabIndex={canClickPlace ? 0 : -1}
                role="button"
                aria-label="Target slot"
                style={{
                  transform: `translate(${slot.cx}px, ${slot.cy}px)`,
                  transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
                  cursor: "pointer",
                }}
              >
                {/* Invisible generous hit area so dropping feels super forgiving */}
                <rect
                  x={-slot.hitW / 2}
                  y={-slot.hitH / 2}
                  width={slot.hitW}
                  height={slot.hitH}
                  rx="24"
                  fill="transparent"
                />
                {/* Visible unlabeled dotted target zone */}
                <rect
                  x={-slot.hitW / 2 + 8}
                  y={-slot.hitH / 2 + 8}
                  width={slot.hitW - 16}
                  height={slot.hitH - 16}
                  rx="20"
                  fill={
                    isHovered
                      ? "rgba(250, 204, 21, 0.22)"
                      : activeCandidateId
                        ? "rgba(56, 189, 248, 0.14)"
                        : "rgba(226, 232, 240, 0.08)"
                  }
                  stroke={
                    isHovered
                      ? "#FACC15"
                      : activeCandidateId
                        ? "#7DD3FC"
                        : "#94A3B8"
                  }
                  strokeWidth={isHovered ? "3.5" : "2.5"}
                  strokeDasharray="8 7"
                />
                {/* Subtle neutral "+" icon (NO protein name revealed!) */}
                <circle
                  cx="0"
                  cy="0"
                  r="13"
                  fill={isHovered ? "#FACC15" : "rgba(15, 23, 42, 0.55)"}
                  stroke={isHovered ? "#FEF08A" : "#64748B"}
                  strokeWidth="2"
                />
                <path
                  d="M -5,0 L 5,0 M 0,-5 L 0,5"
                  stroke={isHovered ? "#451A03" : "#CBD5E1"}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </g>
            );
          })}
        </svg>

        {/* Floating Layer Description Tooltip when hovering a Layer Hint bracket */}
        {showLayerHints && activeLayerTooltip && (
          <div className="layer-tooltip" role="status">
            <strong>{activeLayerTooltip.label}</strong>
            <span>{activeLayerTooltip.description}</span>
          </div>
        )}
      </div>
    </div>
  );
};
