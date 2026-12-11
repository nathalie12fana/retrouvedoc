// Illustration d'une carte d'identité (spécimen fictif, aucune donnée réelle).
export default function IdCard({ variant = "front", blur = false, className = "" }) {
  const cls = `idc ${variant} ${blur ? "blurred" : ""} ${className}`.trim();
  return (
    <svg className={cls} viewBox="0 0 340 214" role="img" aria-label={variant === "front" ? "Illustration : recto d'une carte d'identité" : "Illustration : verso d'une carte d'identité"}>
      <defs>
        <linearGradient id="idc-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F7FBFA" /><stop offset="1" stopColor="#D5E9E5" />
        </linearGradient>
      </defs>
      <rect width="340" height="214" rx="16" fill="url(#idc-bg)" stroke="#B3CFCA" />
      {variant === "front" ? (
        <>
          <path d="M0 16A16 16 0 0 1 16 0h308a16 16 0 0 1 16 16v26H0z" fill="#0E6B6B" />
          <text x="18" y="26" fontSize="13" fontWeight="800" fill="#fff" letterSpacing=".6">CARTE NATIONALE D’IDENTITÉ</text>
          <circle cx="312" cy="21" r="10" fill="#F2A71B" />
          <rect x="18" y="58" width="86" height="106" rx="8" fill="#C5DCD8" />
          <circle cx="61" cy="98" r="21" fill="#7FA5A0" />
          <path d="M26 164c0-27 16-40 35-40s35 13 35 40z" fill="#7FA5A0" />
          <g fontSize="8" fontWeight="700" fill="#4A6368" letterSpacing=".5">
            <text x="120" y="68">NOM</text><text x="120" y="102">PRÉNOMS</text>
            <text x="120" y="136">NÉ(E) LE</text><text x="226" y="136">SEXE</text>
            <text x="120" y="164">N° DE LA PIÈCE</text>
          </g>
          <g fill="#10242B" opacity=".75">
            <rect x="120" y="73" width="132" height="9" rx="4" />
            <rect x="120" y="107" width="104" height="9" rx="4" />
            <rect x="120" y="141" width="72" height="9" rx="4" />
            <rect x="226" y="141" width="22" height="9" rx="4" />
            <rect x="120" y="169" width="96" height="9" rx="4" />
          </g>
          <text x="226" y="128" textAnchor="middle" fontSize="24" fontWeight="800" fill="#D98F08" opacity=".32" transform="rotate(-12 226 128)" letterSpacing="1.5">SPÉCIMEN</text>
          <g fontFamily="monospace" fontSize="9.5" fill="#10242B" opacity=".55">
            <text x="18" y="194">IDXXX0000000&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</text>
            <text x="18" y="206">0000000&lt;&lt;&lt;&lt;&lt;SPECIMEN&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</text>
          </g>
        </>
      ) : (
        <>
          <rect y="26" width="340" height="30" fill="#10242B" />
          <g fill="#10242B" opacity=".75">
            <rect x="20" y="74" width="150" height="9" rx="4" />
            <rect x="20" y="92" width="120" height="9" rx="4" />
            <rect x="20" y="110" width="168" height="9" rx="4" />
          </g>
          <rect x="226" y="72" width="94" height="52" rx="8" fill="#C5DCD8" />
          <path d="M246 112l16-20 12 14 8-8 18 14z" fill="#7FA5A0" />
          <g stroke="#10242B" opacity=".8">
            {Array.from({ length: 44 }).map((_, i) => (
              <line key={i} x1={20 + i * 5.6} x2={20 + i * 5.6} y1="136" y2="160" strokeWidth={i % 3 === 0 ? 3 : 1.5} />
            ))}
          </g>
          <g fontFamily="monospace" fontSize="9.5" fill="#10242B" opacity=".55">
            <text x="18" y="184">IDXXX0000000&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</text>
            <text x="18" y="198">0000000&lt;&lt;&lt;&lt;&lt;SPECIMEN&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</text>
          </g>
        </>
      )}
    </svg>
  );
}
