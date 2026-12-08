import React from "react";
import { RobotMascot, RobotMood } from "../animations/RobotMascot";

interface RobotCornerProps {
  mood: RobotMood;
  message: string;
  hintLabel?: string;
  isWelcomeSpotlight?: boolean;
  onDismissSpotlight?: () => void;
}

export const RobotCorner: React.FC<RobotCornerProps> = ({
  mood,
  message,
  hintLabel,
  isWelcomeSpotlight = false,
  onDismissSpotlight,
}) => {
  const displayTag = hintLabel || (isWelcomeSpotlight ? "WELCOME" : undefined);

  return (
    <div
      className={`robot-corner-slot ${
        isWelcomeSpotlight ? "robot-corner-slot-spotlight" : ""
      }`}
    >
      <section
        className={`workshop-panel robot-corner ${
          mood === "happy" || mood === "celebrate" ? "robot-bounce" : ""
        } ${isWelcomeSpotlight ? "robot-corner-spotlight" : ""}`}
        aria-live="polite"
        aria-label="Workshop Robot Helper"
        onClick={isWelcomeSpotlight ? onDismissSpotlight : undefined}
      >
        <div className="robot-bubble">
          {displayTag && <span className="robot-tag">{displayTag}</span>}
          <p className="robot-message">{message}</p>
        </div>
        <div className="robot-avatar-wrap">
          <RobotMascot
            mood={isWelcomeSpotlight ? "happy" : mood}
            size={76}
            waving={isWelcomeSpotlight}
          />
        </div>
      </section>
    </div>
  );
};
