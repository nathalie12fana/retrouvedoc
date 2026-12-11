export default function Logo({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" role="img" aria-label="Logo RetrouveDoc">
      <rect width="48" height="48" rx="12" fill="#0E6B6B" />
      <path d="M13 9h15l8 8v22a2 2 0 0 1-2 2H13a2 2 0 0 1-2-2V11a2 2 0 0 1 2-2z" fill="#fff" />
      <path d="M28 9v8h8z" fill="#BFDCD8" />
      <circle cx="23" cy="27" r="6" fill="none" stroke="#10242B" strokeWidth="2.5" />
      <path d="M27.5 31.5 33 37" stroke="#F2A71B" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}
