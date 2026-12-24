import React from "react";

const LINES = [6, 18, 30, 42];

// Geometric marks from the Our Values design, drawn in the current text colour
const icons = {
  grid: (
    <>
      {LINES.map((n) => (
        <path key={n} d={`M${n} 1V47M1 ${n}H47`} strokeWidth="1.5" />
      ))}
      {LINES.flatMap((x) => LINES.map((y) => (
        <path key={`${x}-${y}`} d={`M${x} ${y - 4.5}Q${x} ${y} ${x + 4.5} ${y}Q${x} ${y} ${x} ${y + 4.5}Q${x} ${y} ${x - 4.5} ${y}Q${x} ${y} ${x} ${y - 4.5}Z`} fill="currentColor" strokeWidth="1" />
      )))}
    </>
  ),
  diagonals: [10, 18, 26, 34, 42, 50, 58, 66, 74, 82].map((n) => (
    <path key={n} d={`M${Math.max(2, n - 46)} ${Math.min(46, n - 2)}L${Math.min(46, n - 2)} ${Math.max(2, n - 46)}`} strokeWidth="2" />
  )),
  arcs: [6, 11, 16, 21].map((r) => (
    <path key={r} d={`M${24 - r} 1.5A${r} ${r} 0 0 0 ${24 + r} 1.5M${24 - r} 46.5A${r} ${r} 0 0 1 ${24 + r} 46.5`} strokeWidth="2.5" />
  )),
  rings: [4, 8.5, 13, 17.5, 22].map((r) => (
    <circle key={r} cx="24" cy="24" r={r} strokeWidth="2" />
  )),
  rays: Array.from({ length: 20 }, (_, i) => (
    <path key={i} d="M24 20V2" strokeWidth="1.5" transform={`rotate(${i * 18} 24 24)`} />
  )),
  dots: [-3, -2, -1, 0, 1, 2, 3].flatMap((x) => [-3, -2, -1, 0, 1, 2, 3]
    .filter((y) => x * x + y * y <= 10)
    .map((y) => <circle key={`${x}${y}`} cx={24 + x * 6.8} cy={24 + y * 6.8} r="2.7" fill="currentColor" stroke="none" />)),
};

const ValueIcon = ({ name, className = "" }) => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" aria-hidden="true" className={className}>
    {icons[name]}
  </svg>
);

export default ValueIcon;
