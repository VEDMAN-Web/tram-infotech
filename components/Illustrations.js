// Hand-drawn SVG illustrations (no external images).

export function HeroArt() {
  return (
    <svg viewBox="0 0 600 520" role="img" aria-label="Illustration of a red tram passing the Riga skyline">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0f4c5c" />
          <stop offset="1" stopColor="#1b7186" />
        </linearGradient>
        <linearGradient id="tramBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ef5a43" />
          <stop offset="1" stopColor="#c9351f" />
        </linearGradient>
      </defs>

      <rect width="600" height="520" fill="url(#sky)" />

      {/* sun */}
      <circle cx="470" cy="118" r="54" fill="#ff8a6f" opacity="0.9" />
      <circle cx="470" cy="118" r="80" fill="#ff8a6f" opacity="0.15" />

      {/* far skyline */}
      <path
        d="M0 300 L0 250 L40 250 L40 225 L60 205 L80 225 L80 250 L120 250 L120 232 L150 232 L150 250 L178 250 L178 160 L186 120 L190 70 L194 120 L202 160 L202 250 L240 250 L240 228 L262 210 L284 228 L284 250 L320 250 L320 200 Q345 170 370 200 L370 250 L400 250 L400 150 L406 112 L410 86 L414 112 L420 150 L420 250 L460 250 L460 230 L500 230 L500 250 L540 250 L540 216 L560 200 L580 216 L580 250 L600 250 L600 300 Z"
        fill="#0b3c49"
        opacity="0.85"
      />
      {/* near buildings */}
      <path
        d="M0 330 L0 280 L30 280 L30 262 L55 245 L80 262 L80 280 L130 280 L130 268 L160 268 L160 280 L220 280 L220 258 L246 240 L272 258 L272 280 L330 280 L330 266 L380 266 L380 280 L440 280 L440 255 L470 236 L500 255 L500 280 L560 280 L560 264 L600 264 L600 330 Z"
        fill="#0a3440"
      />
      {/* windows */}
      <g fill="#ffd8a8" opacity="0.7">
        <rect x="40" y="292" width="8" height="10" rx="1" />
        <rect x="58" y="292" width="8" height="10" rx="1" />
        <rect x="232" y="290" width="8" height="10" rx="1" />
        <rect x="252" y="290" width="8" height="10" rx="1" />
        <rect x="452" y="288" width="8" height="10" rx="1" />
        <rect x="470" y="288" width="8" height="10" rx="1" />
        <rect x="345" y="294" width="8" height="10" rx="1" />
      </g>

      {/* street */}
      <rect y="330" width="600" height="190" fill="#14181c" />
      <rect y="330" width="600" height="10" fill="#22282e" />

      {/* overhead wire */}
      <line x1="0" y1="226" x2="600" y2="214" stroke="#0a2a33" strokeWidth="3" />
      <line x1="120" y1="200" x2="120" y2="330" stroke="#0a2a33" strokeWidth="5" />
      <line x1="520" y1="196" x2="520" y2="330" stroke="#0a2a33" strokeWidth="5" />

      {/* tram */}
      <g>
        <line x1="300" y1="223" x2="322" y2="268" stroke="#0a2a33" strokeWidth="3" />
        <line x1="322" y1="268" x2="342" y2="268" stroke="#0a2a33" strokeWidth="3" />
        <rect x="150" y="268" width="330" height="116" rx="26" fill="url(#tramBody)" />
        <rect x="150" y="352" width="330" height="10" fill="#f5f2ec" opacity="0.9" />
        <g fill="#cfe7ec">
          <rect x="172" y="286" width="54" height="46" rx="8" />
          <rect x="236" y="286" width="54" height="46" rx="8" />
          <rect x="300" y="286" width="54" height="46" rx="8" />
          <rect x="364" y="286" width="54" height="46" rx="8" />
          <path d="M428 286 L456 286 Q470 290 470 306 L470 332 L428 332 Z" />
        </g>
        <g fill="#ffffff" opacity="0.35">
          <rect x="172" y="286" width="16" height="46" rx="6" />
          <rect x="236" y="286" width="16" height="46" rx="6" />
          <rect x="300" y="286" width="16" height="46" rx="6" />
          <rect x="364" y="286" width="16" height="46" rx="6" />
        </g>
        <rect x="442" y="364" width="18" height="10" rx="3" fill="#ffd8a8" />
        <circle cx="214" cy="392" r="14" fill="#0e1114" />
        <circle cx="264" cy="392" r="14" fill="#0e1114" />
        <circle cx="370" cy="392" r="14" fill="#0e1114" />
        <circle cx="420" cy="392" r="14" fill="#0e1114" />
      </g>

      {/* rails */}
      <rect y="404" width="600" height="6" fill="#3a424b" />
      <rect y="428" width="600" height="6" fill="#3a424b" />

      {/* route line with stops */}
      <path d="M40 476 H560" stroke="#e0412b" strokeWidth="5" strokeDasharray="26 12" strokeLinecap="round" />
      {[60, 220, 380, 540].map((x, i) => (
        <circle key={x} cx={x} cy="476" r="12" fill={i === 2 ? "#e0412b" : "#14181c"} stroke="#e0412b" strokeWidth="5" />
      ))}
    </svg>
  );
}

export function FocusArt() {
  const cards = [
    { x: 196, y: 150, kind: "car" },
    { x: 296, y: 150, kind: "home" },
    { x: 196, y: 262, kind: "bike" },
    { x: 296, y: 262, kind: "job" },
  ];
  return (
    <svg viewBox="0 0 560 480" role="img" aria-label="Illustration of a marketplace app with listings for cars, homes, bikes and jobs">
      <rect width="560" height="480" fill="#ebe5da" />
      <circle cx="96" cy="96" r="120" fill="#e0412b" opacity="0.12" />
      <circle cx="480" cy="400" r="140" fill="#0f4c5c" opacity="0.12" />

      {/* phone */}
      <rect x="168" y="40" width="240" height="420" rx="36" fill="#15181c" />
      <rect x="180" y="54" width="216" height="392" rx="26" fill="#f5f2ec" />
      <rect x="258" y="62" width="60" height="8" rx="4" fill="#15181c" />

      {/* search bar */}
      <rect x="196" y="90" width="184" height="36" rx="18" fill="#ffffff" stroke="#d9d2c4" />
      <circle cx="216" cy="108" r="6" fill="none" stroke="#4a4f57" strokeWidth="2.5" />
      <line x1="220" y1="112" x2="225" y2="117" stroke="#4a4f57" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="234" y="104" width="90" height="8" rx="4" fill="#d9d2c4" />

      {/* listing cards */}
      {cards.map((c) => (
        <g key={c.kind}>
          <rect x={c.x} y={c.y} width="84" height="100" rx="14" fill="#ffffff" stroke="#e3dccf" />
          <rect x={c.x + 8} y={c.y + 8} width="68" height="50" rx="9" fill={c.kind === "home" || c.kind === "job" ? "#d7e7ea" : "#fbe0da"} />
          <ListingIcon kind={c.kind} x={c.x + 42} y={c.y + 33} />
          <rect x={c.x + 8} y={c.y + 68} width="52" height="7" rx="3.5" fill="#15181c" opacity="0.8" />
          <rect x={c.x + 8} y={c.y + 82} width="34" height="7" rx="3.5" fill="#e0412b" />
        </g>
      ))}

      {/* bottom button */}
      <rect x="196" y="384" width="184" height="42" rx="21" fill="#e0412b" />
      <rect x="252" y="401" width="72" height="8" rx="4" fill="#ffffff" />

      {/* floating chips */}
      <g>
        <rect x="372" y="122" width="150" height="50" rx="25" fill="#ffffff" stroke="#e3dccf" />
        <circle cx="398" cy="147" r="13" fill="#e0412b" />
        <path d="M392 147 l4 4 8-9" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="420" y="137" width="84" height="8" rx="4" fill="#15181c" opacity="0.8" />
        <rect x="420" y="151" width="56" height="7" rx="3.5" fill="#d9d2c4" />
      </g>
      <g>
        <rect x="40" y="300" width="150" height="50" rx="25" fill="#0f4c5c" />
        <path d="M60 336 l14-14 10 8 18-18" fill="none" stroke="#ff8a6f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="114" y="318" width="58" height="8" rx="4" fill="#f5f2ec" />
      </g>
    </svg>
  );
}

function ListingIcon({ kind, x, y }) {
  const s = { fill: "none", stroke: kind === "home" || kind === "job" ? "#0f4c5c" : "#e0412b", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" };
  if (kind === "car") {
    return (
      <g transform={`translate(${x - 18} ${y - 12})`} {...s}>
        <path d="M2 18 L6 8 Q8 4 12 4 L24 4 Q28 4 30 8 L34 18" />
        <rect x="0" y="16" width="36" height="10" rx="4" />
        <circle cx="8" cy="27" r="3" />
        <circle cx="28" cy="27" r="3" />
      </g>
    );
  }
  if (kind === "home") {
    return (
      <g transform={`translate(${x - 16} ${y - 15})`} {...s}>
        <path d="M2 14 L16 2 L30 14" />
        <path d="M6 12 V28 H26 V12" />
        <rect x="13" y="18" width="6" height="10" />
      </g>
    );
  }
  if (kind === "bike") {
    return (
      <g transform={`translate(${x - 18} ${y - 12})`} {...s}>
        <circle cx="7" cy="18" r="7" />
        <circle cx="29" cy="18" r="7" />
        <path d="M7 18 L14 6 L24 6 L29 18 M14 6 L19 18 L24 6 M12 2 H17" />
      </g>
    );
  }
  return (
    <g transform={`translate(${x - 16} ${y - 13})`} {...s}>
      <rect x="1" y="8" width="30" height="18" rx="4" />
      <path d="M11 8 V4 Q11 2 13 2 H19 Q21 2 21 4 V8 M1 16 H31" />
    </g>
  );
}

export function MottoArt() {
  return (
    <svg viewBox="0 0 420 320" role="img" aria-label="Illustration of a route line moving forward through stops">
      <path d="M20 280 C 120 280, 120 180, 210 180 S 300 60, 400 60" fill="none" stroke="#ff8a6f" strokeWidth="8" strokeLinecap="round" strokeDasharray="30 16" />
      {[
        [20, 280],
        [210, 180],
        [400, 60],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 2 ? 22 : 16} fill={i === 2 ? "#ff8a6f" : "#0f4c5c"} stroke="#ff8a6f" strokeWidth="6" />
      ))}
      <path d="M392 60 l6 6 12-13" fill="none" stroke="#0f4c5c" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
