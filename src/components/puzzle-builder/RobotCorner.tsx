import React from "react";
import { RobotMascot, RobotMood } from "../animations/RobotMascot";

interface RobotCornerProps {
  mood: RobotMood;
  message: string;
  hintLabel?: string;
}

export const RobotCorner: React.FC<RobotCornerProps> = ({
  mood,
  message,
  hintLabel,
}) => {
  return (
    <section
      className={`workshop-panel robot-corner ${
        mood === "happy" || mood === "celebrate" ? "robot-bounce" : ""
      }`}
      aria-live="polite"
      aria-label="Workshop Robot Helper"
    >
      <div className="robot-bubble">
        {hintLabel && <span className="robot-tag">{hintLabel}</span>}
        <p className="robot-message">{message}</p>
      </div>
      <div className="robot-avatar-wrap">
        <RobotMascot mood={mood} size={76} />
      </div>
    </section>
  );
};
