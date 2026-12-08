import React from "react";
import {
  COMPONENT_BY_ID,
  ComponentId,
  DOCKED_GEOMETRY,
  LAYERS,
  SLOT_GEOMETRY,
  SRC_AT_CAS_DOCKED,
  SRC_AT_CAS_EXPLODED,
  SRC_AT_VINCULIN_DOCKED,
  SRC_AT_VINCULIN_EXPLODED,
  STAGE_HEIGHT,
  STAGE_WIDTH,
  TensionPhase,
  VINCULIN_DOCKED_TENSION_DOCKED,
  VINCULIN_DOCKED_TENSION_EXPLODED,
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
  tensionPhase: TensionPhase;
  canToggleTension: boolean;
  onToggleTension: () => void;
  onReplayTension: () => void;
  shakingSlotId: ComponentId | null;
  recentlyPlacedId: ComponentId | null;
  isCompactViewport?: boolean;
  onClearSelection?: () => void;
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
  tensionPhase,
  canToggleTension,
  onToggleTension,
  onReplayTension,
  shakingSlotId,
  recentlyPlacedId,
  isCompactViewport = false,
  onClearSelection,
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
  const [pinnedLayerId, setPinnedLayerId] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!showLayerHints) {
      setPinnedLayerId(null);
      setHoveredLayerId(null);
    }
  }, [showLayerHints]);

  const activeCandidateId = draggingComponentId ?? selectedComponentId;
  const placedSet = new Set(placedIds);
  const srcPlaced = placedSet.has("src");
  const isTensionOn = tensionPhase !== "off";

  // Smoothly interpolate F-actin stretch between slack (0) -> taut (1), then hold with
  // a subtle elastic rubber-band tug loop (1.0 <-> 1.18) while tension remains ON.
  const [actinStretch, setActinStretch] = React.useState<number>(
    isTensionOn ? 1 : 0
  );
  const actinStretchRef = React.useRef<number>(actinStretch);
  React.useEffect(() => {
    const startVal = actinStretchRef.current;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      const target = isTensionOn ? 1 : 0;
      actinStretchRef.current = target;
      setActinStretch(target);
      return;
    }

    const durationMs = 1150;
    const startTime = performance.now();
    let rafId = 0;

    const step = (now: number) => {
      const elapsed = now - startTime;
      if (isTensionOn) {
        if (elapsed < durationMs) {
          const raw = elapsed / durationMs;
          const eased =
            raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;
          const val = startVal + (1 - startVal) * eased;
          actinStretchRef.current = val;
          setActinStretch(val);
        } else {
          // Gentle, understated elastic rubber-band breath while held under tension (1.0 <-> 1.07)
          const pulseTime = elapsed - durationMs;
          const wave = 0.5 - 0.5 * Math.cos(pulseTime * 0.00185);
          const val = 1 + 0.07 * wave;
          actinStretchRef.current = val;
          setActinStretch(val);
        }
        rafId = window.requestAnimationFrame(step);
      } else {
        const raw = Math.min(1, elapsed / durationMs);
        const eased =
          raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;
        const val = startVal * (1 - eased);
        actinStretchRef.current = val;
        setActinStretch(val);
        if (raw < 1) {
          rafId = window.requestAnimationFrame(step);
        }
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [isTensionOn]);

  const cableT = Math.min(1.06, actinStretch);
  const lerp = (a: number, b: number, t = cableT) =>
    (a + (b - a) * t).toFixed(1);
  // Slack wavy curves (t=0) -> pulled straight & taut (t=1) with constant cable thickness
  const actinPath1 = `M -20,${lerp(36, 54)} Q 220,${lerp(110, 58)} 460,${lerp(96, 60)} Q 700,${lerp(82, 58)} 980,${lerp(38, 54)}`;
  const actinPath2 = `M -20,${lerp(88, 72)} Q 240,${lerp(24, 68)} 480,${lerp(98, 73)} Q 720,${lerp(116, 70)} 980,${lerp(84, 70)}`;

  // Tasteful rubber-band dash stretch anchored above Talin (s=480, dash #15 pinned):
  // Resting dashes (14 18, period=32) stretch cleanly ~1.44x (20 26, period=46) with a gentle 7% steady-state tug.
  const dash1 = 14 + 6 * actinStretch;
  const gap1 = 18 + 8 * actinStretch;
  const period1 = dash1 + gap1;
  const actinDashArray1 = `${dash1.toFixed(1)} ${gap1.toFixed(1)}`;
  const actinDashOffset1 = (480 - 15 * period1).toFixed(1);

  const dash2 = 12 + 5 * actinStretch;
  const gap2 = 20 + 9 * actinStretch;
  const period2 = dash2 + gap2;
  const actinDashArray2 = `${dash2.toFixed(1)} ${gap2.toFixed(1)}`;
  const actinDashOffset2 = (480 - 15 * period2).toFixed(1);

  const isVinculinDocked =
    tensionPhase === "dock" ||
    tensionPhase === "phosphorylate" ||
    tensionPhase === "steady";
  const isTalinUnfolded =
    tensionPhase === "unfold" ||
    tensionPhase === "dock" ||
    tensionPhase === "phosphorylate" ||
    tensionPhase === "steady";

  const getPlacedGeometry = (compId: ComponentId) => {
    if (compId === "vinculin" && isVinculinDocked) {
      return explodedView
        ? VINCULIN_DOCKED_TENSION_EXPLODED
        : VINCULIN_DOCKED_TENSION_DOCKED;
    }
    if (compId === "src") {
      if (tensionPhase === "dock") {
        return explodedView ? SRC_AT_VINCULIN_EXPLODED : SRC_AT_VINCULIN_DOCKED;
      }
      if (tensionPhase === "phosphorylate" || tensionPhase === "steady") {
        return explodedView ? SRC_AT_CAS_EXPLODED : SRC_AT_CAS_DOCKED;
      }
    }
    if (compId === "zyxin" && isTensionOn) {
      const base = activeGeometry.zyxin;
      return { ...base, cy: base.cy - 14 };
    }
    return activeGeometry[compId];
  };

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

  const activeLayerTooltip = LAYERS.find(
    (l) => l.id === (pinnedLayerId ?? hoveredLayerId)
  );
  const selectedComp = selectedComponentId
    ? COMPONENT_BY_ID[selectedComponentId]
    : null;

  return (
    <div className="stage-bezel">
      <div className="stage-viewport">
        <svg
          viewBox={`0 0 ${STAGE_WIDTH} ${STAGE_HEIGHT}`}
          preserveAspectRatio="xMidYMid meet"
          className="stage-svg"
          role="img"
          aria-label="Interactive focal adhesion cell diagram"
          onClick={() => {
            if (pinnedLayerId) setPinnedLayerId(null);
          }}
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

          {/* 3. F-Actin Filaments: true path morph from slack/wavy -> pulled taut at constant thickness, dashes stretch 1:1 with filament */}
          <g opacity="0.96">
            <path
              d={actinPath1}
              fill="none"
              stroke="url(#actin-grad)"
              strokeWidth="28"
              strokeLinecap="round"
            />
            <path
              d={actinPath2}
              fill="none"
              stroke="#F97316"
              strokeWidth="22"
              strokeLinecap="round"
              opacity="0.88"
            />
            <path
              d={actinPath1}
              fill="none"
              stroke="#FEF08A"
              strokeWidth="5"
              strokeDasharray={actinDashArray1}
              strokeDashoffset={actinDashOffset1}
              strokeLinecap="round"
              opacity={lerp(0.42, 0.58, Math.min(1, actinStretch))}
            />
            <path
              d={actinPath2}
              fill="none"
              stroke="#FDE68A"
              strokeWidth="3.5"
              strokeDasharray={actinDashArray2}
              strokeDashoffset={actinDashOffset2}
              strokeLinecap="round"
              opacity={lerp(0.35, 0.5, Math.min(1, actinStretch))}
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
              ? x > 364 && x < 474
              : x > 396 && x < 458;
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
                x={explodedView ? 620 : 532}
                y={explodedView ? 174 : 244}
                width={explodedView ? 130 : 100}
                height={explodedView ? 112 : 62}
                rx="14"
                fill="#C4B5FD"
                opacity="0.07"
                stroke="#C4B5FD"
                strokeDasharray="5 5"
                strokeOpacity="0.45"
              />
              <text
                x={explodedView ? 685 : 582}
                y={explodedView ? 276 : 236}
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
                    onClick={(e) => {
                      e.stopPropagation();
                      setPinnedLayerId((curr) =>
                        curr === layer.id ? null : layer.id
                      );
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`${layer.lines.join(" ")} description`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setPinnedLayerId((curr) =>
                          curr === layer.id ? null : layer.id
                        );
                      }
                    }}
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

          {/* Subtle dashed tethers in Exploded View (baseline only; clean physical motion under tension) */}
          {explodedView && !isTensionOn && (
            <g>
              <path
                d="M 564,226 Q 600,210 644,226"
                fill="none"
                stroke="#DDD6FE"
                strokeWidth="2.5"
                strokeDasharray="6 6"
                opacity={placedSet.has("p130cas") ? "0.85" : "0.55"}
              />
              <path
                d="M 564,342 L 594,335"
                fill="none"
                stroke="#FDA4AF"
                strokeWidth="2.5"
                strokeDasharray="5 5"
                opacity={placedSet.has("paxillin") && placedSet.has("fak") ? "0.9" : "0.5"}
              />
              <path
                d="M 652,334 L 680,334"
                fill="none"
                stroke="#6EE7B7"
                strokeWidth="2.5"
                strokeDasharray="5 5"
                opacity={placedSet.has("src") && placedSet.has("fak") ? "0.9" : "0.5"}
              />
            </g>
          )}

          {/* 9. Placed Protein Components (rendered behind unplaced slots so slots never hide) */}
          {(
            [
              "alpha-integrin",
              "beta-integrin",
              "paxillin",
              "fak",
              "src",
              "talin",
              "vinculin",
              "p130cas",
              "zyxin",
              "vasp",
            ] as ComponentId[]
          ).map((compId) => {
            if (!placedSet.has(compId)) return null;
            const slot = getPlacedGeometry(compId);
            const comp = COMPONENT_BY_ID[compId];
            const qp = quizProgress[compId];
            const isQuizzed = qp.roleSolved && qp.mcqSolved;
            const isJustPlaced = recentlyPlacedId === compId;
            // In Docked mode, keep unfolded Talin at 1.0x vertical scale so its 59px puzzle sockets
            // match Vinculin's pegs to the exact pixel (folded Talin stretches slightly to bridge membrane->actin).
            const effectiveScaleY =
              compId === "talin" && !explodedView && isTalinUnfolded
                ? 1
                : slot.scaleY;

            return (
              <g
                key={compId}
                style={{
                  transform: `translate(${slot.cx}px, ${slot.cy}px)`,
                  transition: "transform 1050ms cubic-bezier(0.25, 0.8, 0.25, 1)",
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
                      transform: effectiveScaleY
                        ? `scale(${slot.scaleY ? 1.02 : 1}, ${effectiveScaleY})`
                        : "scale(1)",
                      transition:
                        "transform 1050ms cubic-bezier(0.25, 0.8, 0.25, 1)",
                    }}
                  >
                    <ProteinArt
                      id={compId}
                      idPrefix="stage"
                      tensionPhase={tensionPhase}
                      srcPlaced={srcPlaced}
                    />
                  </g>
                </g>

                {/* Crisp pill label + completion checkmark */}
                <g
                  style={{
                    transform: `translate(${slot.labelDx}px, ${slot.labelDy}px)`,
                    transition: "transform 1050ms cubic-bezier(0.25, 0.8, 0.25, 1)",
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

          {/* 9b. Brief one-shot golden phosphorylation spark when Src taps Vinculin or p130Cas */}
          {srcPlaced && tensionPhase === "dock" && placedSet.has("vinculin") && (
            <g
              key="spark-vinculin"
              transform={`translate(${explodedView ? 496 : 500}, ${explodedView ? 222 : 202})`}
              pointerEvents="none"
            >
              <g className="kinase-spark-burst">
                <circle r="15" fill="none" stroke="#FDE047" strokeWidth="2.5" />
                <path
                  d="M 0,-13 L 3,-3 L 13,0 L 3,3 L 0,13 L -3,3 L -13,0 L -3,-3 Z"
                  fill="#FEF08A"
                />
              </g>
            </g>
          )}
          {srcPlaced &&
            tensionPhase === "phosphorylate" &&
            placedSet.has("p130cas") && (
              <g
                key="spark-cas"
                transform={`translate(${explodedView ? 656 : 602}, ${explodedView ? 236 : 284})`}
                pointerEvents="none"
              >
                <g className="kinase-spark-burst">
                  <circle r="16" fill="none" stroke="#FDE047" strokeWidth="2.5" />
                  <path
                    d="M 0,-14 L 3.2,-3.2 L 14,0 L 3.2,3.2 L 0,14 L -3.2,3.2 L -14,0 L -3.2,-3.2 Z"
                    fill="#FEF08A"
                  />
                </g>
              </g>
            )}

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
                  transition: "transform 1050ms cubic-bezier(0.25, 0.8, 0.25, 1)",
                  cursor: "pointer",
                }}
              >
                {/* Inner group enables horizontal shake animation without overriding outer translate(cx, cy) */}
                <g className={isShaking ? "drop-slot-shake-inner" : undefined}>
                  {/* Invisible generous hit area so dropping/tapping feels super forgiving */}
                  <rect
                    x={
                      -slot.hitW / 2 -
                      (isCompactViewport && explodedView ? 8 : 0)
                    }
                    y={
                      -slot.hitH / 2 -
                      (isCompactViewport && explodedView ? 8 : 0)
                    }
                    width={
                      slot.hitW + (isCompactViewport && explodedView ? 16 : 0)
                    }
                    height={
                      slot.hitH + (isCompactViewport && explodedView ? 16 : 0)
                    }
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
              </g>
            );
          })}
        </svg>

        {/* Mobile-only compact selected-part pill overlaid neatly at top of stage */}
        {isCompactViewport && selectedComp && (
          <div className="mobile-placing-banner" role="status">
            <span className="mobile-placing-text">
              Placing <strong>{selectedComp.name}</strong> — tap a dotted spot
            </span>
            {onClearSelection && (
              <button
                type="button"
                className="mobile-placing-cancel"
                onClick={onClearSelection}
                aria-label="Cancel selection"
              >
                ✕
              </button>
            )}
          </div>
        )}

        {/* Floating Apply Tension pill with animated curved replay arrow in steady-state */}
        {canToggleTension && (
          <div
            className={`tension-toggle-pill ${
              isTensionOn ? "is-active" : ""
            } ${tensionPhase === "steady" ? "has-replay" : ""}`}
          >
            <button
              type="button"
              className="tension-main-btn"
              onClick={onToggleTension}
              aria-pressed={isTensionOn}
            >
              <span className="tension-pill-dot" aria-hidden="true" />
              <span>
                {tensionPhase === "off"
                  ? "Apply Tension"
                  : tensionPhase === "pull"
                    ? "Tension: Pulling…"
                    : tensionPhase === "unfold"
                      ? "Tension: Unfolding…"
                      : tensionPhase === "dock"
                        ? "Tension: Docking…"
                        : tensionPhase === "phosphorylate"
                          ? "Tension: Signaling…"
                          : "Tension: ON"}
              </span>
            </button>
            <button
              type="button"
              className="tension-replay-btn"
              onClick={(e) => {
                e.stopPropagation();
                onReplayTension();
              }}
              tabIndex={tensionPhase === "steady" ? 0 : -1}
              aria-hidden={tensionPhase !== "steady"}
              aria-label="Replay tension animation from start"
              title="Replay tension sequence"
            >
              <svg
                viewBox="0 0 20 20"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M 4.5,8.5 A 6,6 0 1 1 5.5,14" />
                <path d="M 4.5,4.2 L 4.5,8.8 L 9.1,8.8" />
              </svg>
            </button>
          </div>
        )}

        {/* Floating Layer Description Tooltip when hovering or tapping a Layer Hint bracket */}
        {showLayerHints && activeLayerTooltip && (
          <div className="layer-tooltip" role="status">
            <div className="layer-tooltip-head">
              <strong>{activeLayerTooltip.label}</strong>
              {pinnedLayerId && (
                <button
                  type="button"
                  className="layer-tooltip-close"
                  onClick={() => setPinnedLayerId(null)}
                  aria-label="Close layer hint"
                >
                  ✕
                </button>
              )}
            </div>
            <span>{activeLayerTooltip.description}</span>
          </div>
        )}
      </div>
    </div>
  );
};
