import { ROCK_COLORS, BACKGROUNDS } from '../data/catalog';

// ── Background Scenes ─────────────────────────────────────────
function BackgroundScene({ bg }) {
  if (!bg) return <rect width="160" height="200" fill="#f0e6ff" />;

  if (bg.type === 'gradient') {
    const [c1, c2, c3] = bg.colors;
    return (
      <>
        <defs>
          <linearGradient id={`bg-${bg.id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={c1} />
            <stop offset="100%" stopColor={c3 || c2} />
          </linearGradient>
        </defs>
        <rect width="160" height="200" fill={`url(#bg-${bg.id})`} />
      </>
    );
  }

  switch (bg.scene) {
    case 'beach': return <BeachScene />;
    case 'forest': return <ForestScene />;
    case 'space': return <SpaceScene />;
    case 'rainbow': return <RainbowScene />;
    case 'city': return <CityScene />;
    case 'underwater': return <UnderwaterScene />;
    case 'snow': return <SnowScene />;
    case 'haunted': return <HauntedScene />;
    case 'northpole': return <NorthPoleScene />;
    case 'spring': return <SpringScene />;
    default:
      return <rect width="160" height="200" fill="#f0e6ff" />;
  }
}

function BeachScene() {
  return (
    <>
      <rect width="160" height="200" fill="#87CEEB" />
      <rect y="100" width="160" height="100" fill="#1E90FF" opacity="0.7" />
      <rect y="140" width="160" height="60" fill="#F4A460" />
      <ellipse cx="130" cy="30" rx="20" ry="20" fill="#FFD700" />
      <path d="M0,140 Q40,128 80,140 Q120,152 160,140" fill="#1E90FF" opacity="0.5" />
      <path d="M0,155 Q40,143 80,155 Q120,167 160,155" fill="#87CEEB" opacity="0.4" />
    </>
  );
}

function ForestScene() {
  return (
    <>
      <rect width="160" height="200" fill="#8DC3A7" />
      <rect y="150" width="160" height="50" fill="#5D4037" />
      <polygon points="20,140 40,80 60,140" fill="#2E7D32" />
      <polygon points="60,140 80,70 100,140" fill="#388E3C" />
      <polygon points="100,140 120,85 140,140" fill="#2E7D32" />
      <polygon points="0,150 25,90 50,150" fill="#1B5E20" />
      <polygon points="110,150 135,95 160,150" fill="#1B5E20" />
      <circle cx="30" cy="25" r="12" fill="#A5D6A7" />
      <circle cx="50" cy="20" r="10" fill="#C8E6C9" />
    </>
  );
}

function SpaceScene() {
  return (
    <>
      <rect width="160" height="200" fill="#0a0a1a" />
      {[[15,20],[40,8],[80,15],[110,25],[145,10],[25,50],[70,40],[130,45],[155,30],[8,35],
        [60,65],[100,60],[150,70],[20,80],[90,75]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 1.5 : 1} fill="white" opacity={0.7 + (i % 4) * 0.07} />
      ))}
      <circle cx="125" cy="35" r="15" fill="#C8C8D4" />
      <ellipse cx="125" cy="35" rx="15" ry="15" fill="none" stroke="#9090A4" strokeWidth="1" opacity="0.5" />
      <circle cx="95" cy="20" r="4" fill="#FF6B6B" opacity="0.8" />
      <path d="M80,180 L90,160 L100,180" fill="#6B48FF" opacity="0.5" />
    </>
  );
}

function RainbowScene() {
  return (
    <>
      <rect width="160" height="200" fill="#E8F4FD" />
      <path d="M-10,160 Q80,40 170,160" fill="none" stroke="#FF0000" strokeWidth="8" opacity="0.7" />
      <path d="M-10,160 Q80,52 170,160" fill="none" stroke="#FF7700" strokeWidth="8" opacity="0.7" />
      <path d="M-10,160 Q80,64 170,160" fill="none" stroke="#FFD700" strokeWidth="8" opacity="0.7" />
      <path d="M-10,160 Q80,76 170,160" fill="none" stroke="#00CC00" strokeWidth="8" opacity="0.7" />
      <path d="M-10,160 Q80,88 170,160" fill="none" stroke="#0066FF" strokeWidth="8" opacity="0.7" />
      <path d="M-10,160 Q80,100 170,160" fill="none" stroke="#8800CC" strokeWidth="8" opacity="0.7" />
      <ellipse cx="30" cy="40" rx="22" ry="14" fill="white" />
      <ellipse cx="50" cy="38" rx="18" ry="12" fill="white" />
      <ellipse cx="125" cy="35" rx="20" ry="13" fill="white" />
      <ellipse cx="142" cy="33" rx="15" ry="10" fill="white" />
    </>
  );
}

function CityScene() {
  return (
    <>
      <rect width="160" height="200" fill="#90A4AE" />
      <rect y="130" width="160" height="70" fill="#546E7A" />
      {/* Buildings */}
      <rect x="5" y="80" width="28" height="120" fill="#455A64" />
      <rect x="35" y="100" width="20" height="100" fill="#37474F" />
      <rect x="57" y="60" width="32" height="140" fill="#455A64" />
      <rect x="91" y="90" width="25" height="110" fill="#37474F" />
      <rect x="118" y="70" width="22" height="130" fill="#455A64" />
      <rect x="142" y="95" width="18" height="105" fill="#37474F" />
      {/* Windows */}
      {[[8,90],[8,105],[8,120],[18,90],[18,105],[18,120],
        [60,70],[60,85],[72,70],[72,85],[60,100],[72,100],
        [121,80],[121,95],[130,80],[130,95]].map(([x,y],i) => (
        <rect key={i} x={x} y={y} width="6" height="7" fill="#FFD700" opacity={i % 3 === 0 ? 0.4 : 0.9} />
      ))}
    </>
  );
}

function UnderwaterScene() {
  return (
    <>
      <rect width="160" height="200" fill="#006994" />
      <rect width="160" height="200" fill="#0099CC" opacity="0.4" />
      <rect y="170" width="160" height="30" fill="#8B7355" />
      {/* Bubbles */}
      {[[20,50],[50,80],[100,30],[140,60],[70,110]].map(([x,y],i) => (
        <circle key={i} cx={x} cy={y} r={4 + i % 3 * 2} fill="none" stroke="white" strokeWidth="1.5" opacity="0.5" />
      ))}
      {/* Seaweed */}
      <path d="M15,200 Q10,170 18,150 Q12,130 18,110" fill="none" stroke="#228B22" strokeWidth="5" />
      <path d="M140,200 Q145,175 138,155 Q144,135 140,115" fill="none" stroke="#228B22" strokeWidth="5" />
      {/* Fish */}
      <ellipse cx="120" cy="80" rx="12" ry="7" fill="#FF6B35" />
      <polygon points="132,80 140,74 140,86" fill="#FF6B35" />
      <circle cx="115" cy="78" r="2" fill="#fff" />
      <ellipse cx="45" cy="120" rx="9" ry="5" fill="#FFD700" />
      <polygon points="54,120 60,116 60,124" fill="#FFD700" />
      <circle cx="41" cy="118" r="1.5" fill="#000" />
    </>
  );
}

function SnowScene() {
  return (
    <>
      <rect width="160" height="200" fill="#E3F2FD" />
      <rect y="155" width="160" height="45" fill="white" />
      {/* Snowflakes */}
      {[[20,30],[50,20],[90,35],[130,15],[155,40],[10,60],[75,55],[145,65]].map(([x,y],i) => (
        <g key={i}>
          <line x1={x-5} y1={y} x2={x+5} y2={y} stroke="#90CAF9" strokeWidth="1.5" />
          <line x1={x} y1={y-5} x2={x} y2={y+5} stroke="#90CAF9" strokeWidth="1.5" />
          <line x1={x-4} y1={y-4} x2={x+4} y2={y+4} stroke="#90CAF9" strokeWidth="1.5" />
          <line x1={x+4} y1={y-4} x2={x-4} y2={y+4} stroke="#90CAF9" strokeWidth="1.5" />
        </g>
      ))}
      {/* Snow hills */}
      <ellipse cx="30" cy="160" rx="35" ry="20" fill="white" />
      <ellipse cx="130" cy="162" rx="40" ry="18" fill="white" />
    </>
  );
}

function HauntedScene() {
  return (
    <>
      <rect width="160" height="200" fill="#1a0a2e" />
      <circle cx="80" cy="35" r="18" fill="#F5F5DC" opacity="0.85" />
      {/* Stars */}
      {[[15,20],[50,10],[110,25],[145,15],[30,45]].map(([x,y],i) => (
        <polygon key={i} points={`${x},${y-4} ${x+1.5},${y-1} ${x+4},${y-1} ${x+2},${y+1} ${x+3},${y+4} ${x},${y+2} ${x-3},${y+4} ${x-2},${y+1} ${x-4},${y-1} ${x-1.5},${y-1}`} fill="#FFD700" opacity="0.8" />
      ))}
      {/* Haunted house */}
      <rect x="50" y="120" width="60" height="60" fill="#2d1b4e" />
      <polygon points="35,120 80,70 125,120" fill="#1a0a2e" />
      <polygon points="75,120 80,90 85,120" fill="#3a2260" />
      <rect x="68" y="150" width="24" height="30" fill="#1a0a2e" />
      <rect x="58" y="128" width="15" height="18" fill="#FFD700" opacity="0.4" />
      <rect x="87" y="128" width="15" height="18" fill="#FFD700" opacity="0.4" />
      {/* Bats */}
      <path d="M25,80 Q20,72 28,72 Q25,68 32,72 Q40,72 35,80" fill="#4a2060" />
      <path d="M120,60 Q115,52 123,52 Q120,48 127,52 Q135,52 130,60" fill="#4a2060" />
    </>
  );
}

function NorthPoleScene() {
  return (
    <>
      <rect width="160" height="200" fill="#BBDEFB" />
      <rect y="160" width="160" height="40" fill="white" />
      {/* Candy cane poles */}
      <rect x="18" y="80" width="8" height="80" rx="4" fill="white" />
      <path d="M18,80 Q18,65 26,65 Q34,65 34,80" fill="none" stroke="white" strokeWidth="8" strokeLinecap="round" />
      {[90,95,100,105,110,115,120,125,130,135].map((y,i) => i % 2 === 0 && (
        <rect key={y} x="18" y={y} width="8" height="5" fill="#CC0000" />
      ))}
      <rect x="134" y="80" width="8" height="80" rx="4" fill="white" />
      <path d="M134,80 Q134,65 142,65 Q150,65 150,80" fill="none" stroke="white" strokeWidth="8" strokeLinecap="round" />
      {[90,95,100,105,110,115,120,125,130,135].map((y,i) => i % 2 === 0 && (
        <rect key={y} x="134" y={y} width="8" height="5" fill="#CC0000" />
      ))}
      {/* Snow */}
      {[[25,30],[60,18],[100,28],[140,22]].map(([x,y],i) => (
        <circle key={i} cx={x} cy={y} r={3 + i % 3} fill="white" opacity="0.8" />
      ))}
    </>
  );
}

function SpringScene() {
  return (
    <>
      <rect width="160" height="200" fill="#C8E6C9" />
      <rect y="150" width="160" height="50" fill="#81C784" />
      {/* Sun */}
      <circle cx="130" cy="30" r="18" fill="#FFD700" />
      {[0,45,90,135,180,225,270,315].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        return <line key={i} x1={130 + 22 * Math.cos(rad)} y1={30 + 22 * Math.sin(rad)}
          x2={130 + 30 * Math.cos(rad)} y2={30 + 30 * Math.sin(rad)}
          stroke="#FFD700" strokeWidth="2" />;
      })}
      {/* Flowers */}
      {[[20,155],[50,160],[90,155],[120,162],[150,158]].map(([x,y],i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="6" fill={['#FF6B9D','#FFD700','#FF6B9D','#9B7EC8','#FF6B35'][i]} />
          <circle cx={x} cy={y} r="3" fill="#FFD700" />
        </g>
      ))}
      <ellipse cx="35" cy="40" rx="20" ry="12" fill="white" />
      <ellipse cx="52" cy="38" rx="16" ry="10" fill="white" />
    </>
  );
}

// ── Hat SVG elements ──────────────────────────────────────────
function HatLayer({ hatId }) {
  switch (hatId) {
    case 'tophat':
      return (
        <g>
          <rect x="60" y="48" width="40" height="30" fill="#1a1a1a" rx="2" />
          <rect x="48" y="76" width="64" height="8" fill="#1a1a1a" rx="3" />
          <rect x="63" y="51" width="8" height="24" fill="#2d2d2d" />
        </g>
      );
    case 'baseball':
      return (
        <g>
          <path d="M55,82 A25,28 0 0,1 105,82" fill="#CC4400" />
          <ellipse cx="80" cy="82" rx="25" ry="7" fill="#CC4400" />
          <rect x="46" y="79" width="25" height="6" fill="#AA3300" rx="2" />
          <rect x="70" y="55" width="20" height="28" rx="10" fill="#CC4400" />
        </g>
      );
    case 'crown':
      return (
        <g>
          <polygon points="52,78 65,52 72,68 80,46 88,68 95,52 108,78" fill="#FFD700" />
          <rect x="52" y="74" width="56" height="12" fill="#FFD700" rx="2" />
          <circle cx="65" cy="76" r="4" fill="#FF4444" />
          <circle cx="80" cy="76" r="4" fill="#4444FF" />
          <circle cx="95" cy="76" r="4" fill="#44FF44" />
          <rect x="56" y="74" width="48" height="2" fill="#CC9900" />
        </g>
      );
    case 'flowercrown':
      return (
        <g>
          <path d="M48,82 Q80,68 112,82" stroke="#5D4037" strokeWidth="3" fill="none" />
          {[[52,80],[63,73],[74,69],[80,67],[86,69],[97,73],[108,80]].map(([x,y],i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="7" fill={['#FF6B9D','#FFD700','#FF8E53','#9B7EC8','#FF6B9D','#FFD700','#FF8E53'][i]} />
              <circle cx={x} cy={y} r="3" fill="#FFF176" />
            </g>
          ))}
        </g>
      );
    case 'hardhat':
      return (
        <g>
          <ellipse cx="80" cy="78" rx="32" ry="8" fill="#FF8F00" />
          <path d="M52,78 Q52,52 80,52 Q108,52 108,78" fill="#FFA000" />
          <rect x="60" y="58" width="40" height="6" fill="#FF6F00" rx="1" />
        </g>
      );
    case 'santahat':
      return (
        <g>
          <polygon points="80,16 55,78 105,78" fill="#CC0000" />
          <ellipse cx="80" cy="78" rx="26" ry="9" fill="#EEEEEE" />
          <circle cx="80" cy="16" r="7" fill="#EEEEEE" />
          <polygon points="80,18 57,78 103,78" fill="#B71C1C" opacity="0.3" />
        </g>
      );
    case 'witchhat':
      return (
        <g>
          <polygon points="80,12 52,78 108,78" fill="#2d1b4e" />
          <ellipse cx="80" cy="78" rx="34" ry="11" fill="#2d1b4e" />
          <ellipse cx="80" cy="78" rx="34" ry="11" fill="none" stroke="#6B48FF" strokeWidth="2.5" />
          <line x1="58" y1="50" x2="72" y2="45" stroke="#6B48FF" strokeWidth="1.5" />
          <circle cx="73" cy="44" r="3" fill="#FFD700" />
        </g>
      );
    case 'bunnyears':
      return (
        <g>
          <ellipse cx="65" cy="50" rx="11" ry="25" fill="#FFCCE5" />
          <ellipse cx="65" cy="50" rx="6" ry="19" fill="#FF99CC" />
          <ellipse cx="95" cy="50" rx="11" ry="25" fill="#FFCCE5" />
          <ellipse cx="95" cy="50" rx="6" ry="19" fill="#FF99CC" />
        </g>
      );
    case 'partyhat':
      return (
        <g>
          <polygon points="80,16 56,80 104,80" fill="#FF6B9D" />
          <ellipse cx="80" cy="80" rx="24" ry="8" fill="#FF99CC" />
          <circle cx="70" cy="50" r="3.5" fill="#FFD700" />
          <circle cx="84" cy="38" r="3" fill="#FFD700" />
          <circle cx="77" cy="65" r="3" fill="#FFD700" />
          <circle cx="88" cy="56" r="2.5" fill="#fff" />
          <line x1="80" y1="16" x2="74" y2="3" stroke="#FF99CC" strokeWidth="1.5" />
          <circle cx="74" cy="3" r="3" fill="#FFD700" />
        </g>
      );
    case 'leprechaunhat':
      return (
        <g>
          <rect x="62" y="46" width="36" height="32" fill="#2E7D32" rx="2" />
          <rect x="50" y="76" width="60" height="8" fill="#2E7D32" rx="3" />
          <rect x="62" y="64" width="36" height="8" fill="#FFD700" />
          <rect x="62" y="64" width="36" height="8" fill="#000" opacity="0.2" />
          <rect x="72" y="64" width="16" height="8" fill="#FFD700" />
          <circle cx="80" cy="68" r="4" fill="#000" />
          <circle cx="80" cy="68" r="2" fill="#4CAF50" />
        </g>
      );
    case 'christmastree':
      return (
        <g>
          <polygon points="80,20 58,58 102,58" fill="#2E7D32" />
          <polygon points="80,38 55,72 105,72" fill="#388E3C" />
          <polygon points="80,55 52,84 108,84" fill="#2E7D32" />
          <rect x="74" y="84" width="12" height="8" fill="#5D4037" />
          <circle cx="80" cy="20" r="5" fill="#FFD700" />
          {[[68,48],[90,44],[62,64],[96,60],[72,76],[88,72]].map(([x,y],i) => (
            <circle key={i} cx={x} cy={y} r="3" fill={['#FF0000','#FFD700','#0000FF','#FF0000','#FFD700','#00FF00'][i]} />
          ))}
        </g>
      );
    case 'graduationcap':
      return (
        <g>
          <ellipse cx="80" cy="70" rx="30" ry="8" fill="#1a1a1a" />
          <rect x="68" y="52" width="24" height="18" fill="#1a1a1a" rx="1" />
          <polygon points="80,52 55,64 80,76 105,64" fill="#2d2d2d" />
          <line x1="105" y1="64" x2="108" y2="80" stroke="#FFD700" strokeWidth="2" />
          <circle cx="108" cy="82" r="4" fill="#FFD700" />
        </g>
      );
    case 'cowboy':
      return (
        <g>
          <ellipse cx="80" cy="78" rx="38" ry="9" fill="#8B4513" />
          <path d="M54,78 Q52,52 80,48 Q108,52 106,78" fill="#A0522D" />
          <path d="M42,78 Q48,66 54,78" fill="#8B4513" />
          <path d="M118,78 Q112,66 106,78" fill="#8B4513" />
          <line x1="56" y1="60" x2="104" y2="60" stroke="#6B3410" strokeWidth="2" />
          <rect x="74" y="58" width="12" height="4" fill="#FFD700" rx="1" />
        </g>
      );
    case 'beanie':
      return (
        <g>
          <path d="M52,80 Q52,48 80,46 Q108,48 108,80" fill="#1565C0" />
          <rect x="52" y="76" width="56" height="10" fill="#0D47A1" rx="4" />
          <circle cx="80" cy="47" r="8" fill="#E3F2FD" />
          {[55,65,75,85,95,105].map((x,i) => (
            <line key={i} x1={x} y1="76" x2={x} y2="86" stroke="#1976D2" strokeWidth="1.5" />
          ))}
        </g>
      );
    case 'sunhat':
      return (
        <g>
          <ellipse cx="80" cy="76" rx="40" ry="10" fill="#F9A825" />
          <path d="M52,76 Q52,52 80,50 Q108,52 108,76" fill="#FBC02D" />
          <ellipse cx="80" cy="76" rx="40" ry="10" fill="none" stroke="#E65100" strokeWidth="1.5" />
          <ellipse cx="80" cy="66" rx="10" ry="4" fill="#FF7043" />
          {[55,65,75,85,95,105].map((x,i) => (
            <line key={i} x1={x} y1="70" x2={x + 2} y2="80" stroke="#E65100" strokeWidth="1" opacity="0.5" />
          ))}
        </g>
      );
    default:
      return null;
  }
}

// ── Glasses SVG elements ──────────────────────────────────────
function GlassesLayer({ glassesId }) {
  switch (glassesId) {
    case 'sunglasses':
      return (
        <g>
          <rect x="46" y="97" width="26" height="16" fill="#222" rx="5" />
          <rect x="88" y="97" width="26" height="16" fill="#222" rx="5" />
          <line x1="72" y1="105" x2="88" y2="105" stroke="#333" strokeWidth="2.5" />
          <line x1="36" y1="103" x2="46" y2="103" stroke="#333" strokeWidth="2" />
          <line x1="114" y1="103" x2="124" y2="103" stroke="#333" strokeWidth="2" />
        </g>
      );
    case 'roundglasses':
      return (
        <g>
          <circle cx="61" cy="105" r="14" fill="none" stroke="#8B4513" strokeWidth="2.5" />
          <circle cx="99" cy="105" r="14" fill="none" stroke="#8B4513" strokeWidth="2.5" />
          <circle cx="61" cy="105" r="14" fill="#ADD8E6" opacity="0.15" />
          <circle cx="99" cy="105" r="14" fill="#ADD8E6" opacity="0.15" />
          <line x1="75" y1="105" x2="85" y2="105" stroke="#8B4513" strokeWidth="2.5" />
          <line x1="37" y1="102" x2="47" y2="102" stroke="#8B4513" strokeWidth="2" />
          <line x1="113" y1="102" x2="123" y2="102" stroke="#8B4513" strokeWidth="2" />
        </g>
      );
    case 'heartglasses':
      return (
        <g>
          <path d="M46,106 C46,99 52,99 56,103 C60,99 66,99 66,106 C66,110 56,117 56,117 C56,117 46,110 46,106Z" fill="#FF6B9D" />
          <path d="M82,106 C82,99 88,99 92,103 C96,99 102,99 102,106 C102,110 92,117 92,117 C92,117 82,110 82,106Z" fill="#FF6B9D" />
          <line x1="66" y1="106" x2="82" y2="106" stroke="#FF99CC" strokeWidth="2" />
          <line x1="36" y1="104" x2="46" y2="104" stroke="#FF99CC" strokeWidth="2" />
          <line x1="102" y1="104" x2="112" y2="104" stroke="#FF99CC" strokeWidth="2" />
        </g>
      );
    case 'starglasses':
      return (
        <g>
          {[56, 104].map((cx, idx) => (
            <g key={idx}>
              {[0,72,144,216,288].map((angle, i) => {
                const rad = (angle * Math.PI) / 180;
                const r1 = 14, r2 = 7;
                const nextRad = ((angle + 36) * Math.PI) / 180;
                return (
                  <polygon key={i}
                    points={`${cx + r1 * Math.cos(rad - Math.PI/2)},${105 + r1 * Math.sin(rad - Math.PI/2)} ${cx + r2 * Math.cos(nextRad - Math.PI/2)},${105 + r2 * Math.sin(nextRad - Math.PI/2)}`}
                  />
                );
              })}
              <polygon
                fill="#FFD700"
                points={[0,72,144,216,288,36,108,180,252,324].map((a,i) => {
                  const r = i % 2 === 0 ? 13 : 6;
                  const rad = (a * Math.PI) / 180 - Math.PI/2;
                  return `${cx + r * Math.cos(rad)},${105 + r * Math.sin(rad)}`;
                }).join(' ')}
              />
            </g>
          ))}
          <line x1="70" y1="105" x2="90" y2="105" stroke="#CC9900" strokeWidth="2" />
        </g>
      );
    case 'monocle':
      return (
        <g>
          <circle cx="97" cy="104" r="16" fill="none" stroke="#8B6914" strokeWidth="2.5" />
          <circle cx="97" cy="104" r="16" fill="#ADD8E6" opacity="0.12" />
          <line x1="108" y1="116" x2="118" y2="126" stroke="#8B6914" strokeWidth="1.5" />
          <circle cx="119" cy="127" r="2" fill="#8B6914" />
          <line x1="113" y1="104" x2="123" y2="104" stroke="#8B6914" strokeWidth="2" />
        </g>
      );
    case 'skigoggles':
      return (
        <g>
          <rect x="42" y="95" width="76" height="20" fill="#FF8C00" rx="8" />
          <rect x="44" y="97" width="72" height="16" fill="#FFA500" rx="6" />
          <rect x="46" y="99" width="30" height="12" fill="#87CEEB" rx="4" opacity="0.7" />
          <rect x="84" y="99" width="30" height="12" fill="#87CEEB" rx="4" opacity="0.7" />
          <rect x="76" y="103" width="8" height="4" fill="#FF8C00" />
          <line x1="36" y1="104" x2="42" y2="104" stroke="#FF8C00" strokeWidth="3" />
          <line x1="118" y1="104" x2="124" y2="104" stroke="#FF8C00" strokeWidth="3" />
        </g>
      );
    case '3dglasses':
      return (
        <g>
          <rect x="46" y="97" width="26" height="16" fill="#CC0000" rx="3" opacity="0.8" />
          <rect x="88" y="97" width="26" height="16" fill="#0000CC" rx="3" opacity="0.8" />
          <rect x="72" y="100" width="16" height="10" fill="#1a1a1a" />
          <line x1="36" y1="103" x2="46" y2="103" stroke="#1a1a1a" strokeWidth="2" />
          <line x1="114" y1="103" x2="124" y2="103" stroke="#1a1a1a" strokeWidth="2" />
        </g>
      );
    default:
      return null;
  }
}

// ── Accessory SVG elements ────────────────────────────────────
function AccessoryLayer({ accessoryId }) {
  switch (accessoryId) {
    case 'bowtie':
      return (
        <g>
          <polygon points="62,134 80,142 62,150" fill="#CC0000" />
          <polygon points="98,134 80,142 98,150" fill="#CC0000" />
          <circle cx="80" cy="142" r="5" fill="#AA0000" />
          <polygon points="62,134 80,142 62,150" fill="#BB0000" opacity="0.4" />
        </g>
      );
    case 'scarf':
      return (
        <g>
          <path d="M42,128 Q80,120 118,128 L118,142 Q80,134 42,142Z" fill="#CC0000" />
          <path d="M42,128 Q80,122 118,128" fill="#AA0000" opacity="0.4" />
          {/* Fringe */}
          {[46,54,62,70,78,86,94,102,110].map((x,i) => (
            <line key={i} x1={x} y1="142" x2={x - 2} y2="152" stroke="#CC0000" strokeWidth="2" />
          ))}
        </g>
      );
    case 'lei':
      return (
        <g>
          <path d="M42,130 Q80,122 118,130 Q118,138 80,145 Q42,138 42,130Z" fill="none" stroke="#FF6B9D" strokeWidth="2" />
          {[0,20,40,60,80,100,120,140,160,180,200,220,240,260,280,300,320,340].map((angle,i) => {
            const rad = (angle * Math.PI) / 180;
            const cx = 80 + 38 * Math.cos(rad);
            const cy = 134 + 8 * Math.sin(rad);
            return <circle key={i} cx={cx} cy={cy} r="4" fill={['#FF6B9D','#FFD700','#FF8E53','#9B7EC8','#5CB85C','#FF6B9D','#FFD700'][i%7]} />;
          })}
        </g>
      );
    case 'cape':
      return (
        <g>
          <path d="M52,106 L28,170 Q80,158 132,170 L108,106 Q80,118 52,106Z" fill="#6B48FF" />
          <path d="M52,106 L32,166 Q80,155 128,166 L108,106" fill="#5533CC" opacity="0.4" />
          <path d="M52,106 Q80,112 108,106" fill="#8B68FF" />
        </g>
      );
    case 'spiderwebs':
      return (
        <g>
          {/* Web in top-left of rock */}
          <line x1="58" y1="96" x2="75" y2="108" stroke="#ddd" strokeWidth="0.8" />
          <line x1="58" y1="102" x2="75" y2="108" stroke="#ddd" strokeWidth="0.8" />
          <line x1="65" y1="96" x2="75" y2="108" stroke="#ddd" strokeWidth="0.8" />
          <path d="M60,99 Q67,102 72,105" fill="none" stroke="#ddd" strokeWidth="0.8" />
          <path d="M59,103 Q65,104 70,106" fill="none" stroke="#ddd" strokeWidth="0.8" />
          <circle cx="75" cy="112" r="2" fill="#1a1a1a" />
          <line x1="73" y1="112" x2="66" y2="118" stroke="#1a1a1a" strokeWidth="0.7" />
          <line x1="75" y1="114" x2="75" y2="120" stroke="#1a1a1a" strokeWidth="0.7" />
          <line x1="77" y1="112" x2="84" y2="118" stroke="#1a1a1a" strokeWidth="0.7" />
        </g>
      );
    case 'tinsel':
      return (
        <g>
          <path d="M44,126 Q53,120 62,126 Q71,132 80,126 Q89,120 98,126 Q107,132 116,126" fill="none" stroke="#FFD700" strokeWidth="4" />
          <path d="M44,132 Q53,126 62,132 Q71,138 80,132 Q89,126 98,132 Q107,138 116,132" fill="none" stroke="#C0C0C0" strokeWidth="3" />
          {[48,60,72,84,96,108].map((x,i) => (
            <circle key={i} cx={x} cy={i%2===0?124:132} r="3" fill={['#FF0000','#FFD700','#00CC00','#FF0000','#FFD700','#00CC00'][i]} />
          ))}
        </g>
      );
    case 'heartnecklace':
      return (
        <g>
          <path d="M60,118 Q80,112 100,118" fill="none" stroke="#FFD700" strokeWidth="1.5" />
          <path d="M74,128 C74,122 80,122 80,126 C80,122 86,122 86,128 C86,132 80,136 80,136 C80,136 74,132 74,128Z" fill="#FF6B9D" />
        </g>
      );
    case 'shamrock':
      return (
        <g>
          <circle cx="76" cy="130" r="6" fill="#2E7D32" />
          <circle cx="84" cy="130" r="6" fill="#2E7D32" />
          <circle cx="80" cy="124" r="6" fill="#2E7D32" />
          <circle cx="80" cy="136" r="5" fill="#2E7D32" />
          <line x1="80" y1="136" x2="80" y2="146" stroke="#2E7D32" strokeWidth="2" />
        </g>
      );
    case 'tiara':
      return (
        <g>
          <path d="M50,122 L58,108 L66,120 L74,104 L80,118 L86,104 L94,120 L102,108 L110,122" fill="none" stroke="#FFD700" strokeWidth="2.5" />
          <path d="M50,122 L110,122" stroke="#FFD700" strokeWidth="3" />
          {[58,74,80,86,102].map((x,i) => (
            <circle key={i} cx={x} cy={[108,104,118,104,108][i]} r="3" fill={i===2?'#FF6B9D':'#E8E8E8'} />
          ))}
        </g>
      );
    case 'medalion':
      return (
        <g>
          <line x1="80" y1="108" x2="80" y2="122" stroke="#FFD700" strokeWidth="2" />
          <circle cx="80" cy="130" r="10" fill="#FFD700" />
          <circle cx="80" cy="130" r="8" fill="#FFC107" />
          <circle cx="80" cy="130" r="5" fill="#FFD700" />
          <text x="80" y="134" textAnchor="middle" fontSize="7" fill="#8B6914" fontWeight="bold">★</text>
        </g>
      );
    default:
      return null;
  }
}

// ── Rock Body ─────────────────────────────────────────────────
function RockBody({ type, color }) {
  const col = ROCK_COLORS.find(c => c.id === color) || ROCK_COLORS[0];

  const shapes = {
    round: (
      <>
        <ellipse cx="80" cy="115" rx="58" ry="50" fill={col.fill} />
        <ellipse cx="80" cy="115" rx="58" ry="50" fill="none" stroke={col.shade} strokeWidth="1.5" />
      </>
    ),
    flat: (
      <>
        <ellipse cx="80" cy="125" rx="66" ry="34" fill={col.fill} />
        <ellipse cx="80" cy="125" rx="66" ry="34" fill="none" stroke={col.shade} strokeWidth="1.5" />
      </>
    ),
    tall: (
      <>
        <ellipse cx="80" cy="112" rx="48" ry="58" fill={col.fill} />
        <ellipse cx="80" cy="112" rx="48" ry="58" fill="none" stroke={col.shade} strokeWidth="1.5" />
      </>
    ),
    chunky: (
      <>
        <rect x="24" y="76" width="112" height="88" fill={col.fill} rx="32" />
        <rect x="24" y="76" width="112" height="88" fill="none" stroke={col.shade} strokeWidth="1.5" rx="32" />
      </>
    ),
    heart: (
      <>
        <path d="M80,148 C80,148 28,118 28,88 C28,72 40,62 56,62 C64,62 72,66 80,74 C88,66 96,62 104,62 C120,62 132,72 132,88 C132,118 80,148 80,148Z" fill={col.fill} />
        <path d="M80,148 C80,148 28,118 28,88 C28,72 40,62 56,62 C64,62 72,66 80,74 C88,66 96,62 104,62 C120,62 132,72 132,88 C132,118 80,148 80,148Z" fill="none" stroke={col.shade} strokeWidth="1.5" />
      </>
    ),
  };

  return (
    <>
      {/* Shadow */}
      <ellipse cx="80" cy="168" rx="52" ry="8" fill="rgba(0,0,0,0.12)" />
      {shapes[type] || shapes.round}
      {/* Highlight */}
      <ellipse cx="60" cy="96" rx="20" ry="14" fill={col.highlight} />
      {/* Speckles */}
      <circle cx="95" cy="125" r="3" fill={col.shade} opacity="0.3" />
      <circle cx="72" cy="135" r="2" fill={col.shade} opacity="0.25" />
      <circle cx="88" cy="105" r="1.5" fill={col.shade} opacity="0.2" />
    </>
  );
}

// ── Main RockDisplay Component ────────────────────────────────
export default function RockDisplay({ rock, size = 160, showName = false }) {
  const bg = BACKGROUNDS.find(b => b.id === rock.backgroundId) || BACKGROUNDS[0];
  const svgHeight = 200;

  return (
    <div style={{ textAlign: 'center' }}>
      <svg
        width={size}
        height={size * (svgHeight / 160)}
        viewBox={`0 0 160 ${svgHeight}`}
        style={{ borderRadius: '12px', display: 'block' }}
        aria-label={`${rock.name} the ${rock.type} rock`}
      >
        {/* Background */}
        <BackgroundScene bg={bg} />

        {/* Cape goes behind rock */}
        {rock.outfit?.accessory === 'cape' && <AccessoryLayer accessoryId="cape" />}

        {/* Rock body */}
        <RockBody type={rock.type} color={rock.colorId} />

        {/* Hat */}
        {rock.outfit?.hat && rock.outfit.hat !== 'none' && (
          <HatLayer hatId={rock.outfit.hat} />
        )}

        {/* Glasses */}
        {rock.outfit?.glasses && rock.outfit.glasses !== 'none' && (
          <GlassesLayer glassesId={rock.outfit.glasses} />
        )}

        {/* Accessory (non-cape) */}
        {rock.outfit?.accessory && rock.outfit.accessory !== 'none' && rock.outfit.accessory !== 'cape' && (
          <AccessoryLayer accessoryId={rock.outfit.accessory} />
        )}
      </svg>

      {showName && (
        <div style={{
          marginTop: '6px',
          fontWeight: 700,
          fontSize: '14px',
          color: '#4a3060',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          maxWidth: size,
        }}>
          {rock.name}
        </div>
      )}
    </div>
  );
}
