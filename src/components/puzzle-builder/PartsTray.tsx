import React from "react";
import {
  COMPONENTS,
  ComponentId,
  SLOT_GEOMETRY,
} from "../../data/focalAdhesion";
import { ComponentQuizProgress } from "../../state/sessionStore";
import { ProteinArt } from "../animations/ProteinArt";

interface PartsTrayProps {
  placedIds: ComponentId[];
  quizProgress: Record<ComponentId, ComponentQuizProgress>;
  selectedComponentId: ComponentId | null;
  showLayerHints: boolean;
  isCompactViewport?: boolean;
  onSelectComponent: (id: ComponentId) => void;
  onDragStartComponent: (id: ComponentId) => void;
  onDragEndComponent: () => void;
  onInspectPlaced: (id: ComponentId) => void;
}

export const PartsTray: React.FC<PartsTrayProps> = ({
  placedIds,
  quizProgress,
  selectedComponentId,
  showLayerHints,
  isCompactViewport = false,
  onSelectComponent,
  onDragStartComponent,
  onDragEndComponent,
  onInspectPlaced,
}) => {
  const placedSet = new Set(placedIds);

  const sortedComponents = React.useMemo(() => {
    const remaining = COMPONENTS.filter((c) => !placedSet.has(c.id));
    const done = COMPONENTS.filter((c) => placedSet.has(c.id));
    return [...remaining, ...done];
  }, [placedIds]);

  return (
    <aside className="workshop-panel parts-tray" aria-label="Protein Parts">
      <div className="panel-plaque">
        <span className="panel-plaque-title">PARTS</span>
        <span className="panel-plaque-swipe-hint" aria-hidden="true">
          tap a chip · swipe →
        </span>
        <span className="panel-plaque-count">
          {COMPONENTS.length - placedIds.length} left
        </span>
      </div>

      <p className="tray-instructions">
        {isCompactViewport
          ? "Tap a part below, then tap its dotted spot on the diagram."
          : "Drag a part onto the diagram, or click a part and then its spot."}
      </p>

      <div className="parts-list">
        {sortedComponents.map((comp) => {
          const isPlaced = placedSet.has(comp.id);
          const qp = quizProgress[comp.id];
          const isQuizzed = qp.roleSolved && qp.mcqSolved;
          const isSelected = selectedComponentId === comp.id;
          const slot = SLOT_GEOMETRY[comp.id];

          return (
            <button
              key={comp.id}
              type="button"
              draggable={!isPlaced && !isCompactViewport}
              onDragStart={(e) => {
                if (isPlaced) {
                  e.preventDefault();
                  return;
                }
                e.dataTransfer.setData("text/plain", comp.id);
                e.dataTransfer.effectAllowed = "move";
                onDragStartComponent(comp.id);
              }}
              onDragEnd={onDragEndComponent}
              onClick={() => {
                if (isPlaced) {
                  onInspectPlaced(comp.id);
                } else {
                  onSelectComponent(comp.id);
                }
              }}
              className={`part-card ${isSelected ? "part-card-selected" : ""} ${
                isPlaced ? "part-card-placed" : ""
              }`}
              style={{
                borderColor: isSelected ? "#FACC15" : undefined,
              }}
            >
              <div
                className="part-thumb"
                style={{
                  background: `radial-gradient(circle at center, ${slot.accentColor}26, #0B2235 80%)`,
                }}
              >
                <svg viewBox="-50 -106 100 212" className="part-thumb-svg">
                  <ProteinArt id={comp.id} idPrefix="tray" />
                </svg>
              </div>

              <div className="part-meta">
                <div className="part-title-row">
                  <span className="part-name">{comp.name}</span>
                  {isPlaced ? (
                    <span
                      className={`part-status-pill ${
                        isQuizzed ? "pill-mastered" : "pill-quiz-pending"
                      }`}
                    >
                      {isQuizzed ? "✓ Done" : "Needs Quiz"}
                    </span>
                  ) : comp.recommendedStart ? (
                    <span className="part-status-pill pill-start">Start</span>
                  ) : showLayerHints && comp.mechanosensitive ? (
                    <span className="part-status-pill pill-mechano">
                      Mechanosensitive
                    </span>
                  ) : null}
                </div>
                <p className="part-clue">{comp.traySummary}</p>
              </div>
            </button>
          );
        })}
      </div>
    </aside>
  );
};
