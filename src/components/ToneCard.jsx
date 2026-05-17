import React from "react";

export default function ToneCard({ tone, selected, onClick }) {
  return (
    <button
      onClick={() => onClick(tone.id)}
      className={`tone-card ${selected ? "selected" : ""}`}
      style={{
        "--tone-color": tone.color,
        "--tone-bg": tone.bg,
        "--tone-border": tone.border,
      }}
      aria-pressed={selected}
    >
      <span className="tone-icon" aria-hidden="true">
        {tone.icon}
      </span>
      <span className="tone-label">{tone.label}</span>
      <span className="tone-desc">{tone.description}</span>
      {selected && (
        <span className="tone-check" aria-hidden="true">
          ✓
        </span>
      )}
    </button>
  );
}
