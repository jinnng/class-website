export default function RobotAvatar({ size = 40 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Antenna */}
      <line x1="40" y1="8" x2="40" y2="18" stroke="#a78bfa" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="40" cy="6" r="3" fill="#38bdf8" />

      {/* Head */}
      <rect x="18" y="18" width="44" height="34" rx="10" fill="#1a1a2e" stroke="#7c3aed" strokeWidth="2" />

      {/* Eyes */}
      <circle cx="30" cy="32" r="6" fill="#16213e" stroke="#38bdf8" strokeWidth="1.5" />
      <circle cx="50" cy="32" r="6" fill="#16213e" stroke="#38bdf8" strokeWidth="1.5" />
      {/* Eye glow */}
      <circle cx="30" cy="32" r="3" fill="#38bdf8">
        <animate attributeName="opacity" values="1;0.4;1" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx="50" cy="32" r="3" fill="#38bdf8">
        <animate attributeName="opacity" values="1;0.4;1" dur="2s" begin="0.5s" repeatCount="indefinite" />
      </circle>
      {/* Pupil shine */}
      <circle cx="32" cy="30" r="1" fill="white" opacity="0.8" />
      <circle cx="52" cy="30" r="1" fill="white" opacity="0.8" />

      {/* Mouth */}
      <rect x="30" y="44" width="20" height="4" rx="2" fill="#7c3aed" opacity="0.8" />

      {/* Body */}
      <rect x="24" y="54" width="32" height="18" rx="6" fill="#1a1a2e" stroke="#7c3aed" strokeWidth="1.5" />
      {/* Body details */}
      <circle cx="33" cy="63" r="3" fill="#38bdf8" opacity="0.6" />
      <circle cx="40" cy="63" r="3" fill="#7c3aed" opacity="0.6" />
      <circle cx="47" cy="63" r="3" fill="#38bdf8" opacity="0.6" />

      {/* Arms */}
      <rect x="10" y="56" width="12" height="6" rx="3" fill="#1a1a2e" stroke="#7c3aed" strokeWidth="1.5" />
      <rect x="58" y="56" width="12" height="6" rx="3" fill="#1a1a2e" stroke="#7c3aed" strokeWidth="1.5" />
    </svg>
  );
}
