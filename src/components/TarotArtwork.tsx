import React from 'react';

interface TarotArtworkProps {
  cardId: number;
  className?: string;
}

/**
 * 22 tác phẩm minh họa SVG độc bản theo phong cách khắc vàng (champagne gold filigree)
 * trên nền chàm đêm (#171329) cho toàn bộ 22 lá Major Arcana.
 */
export const TarotArtwork: React.FC<TarotArtworkProps> = ({ cardId, className = '' }) => {
  const renderSymbol = (id: number) => {
    switch (id) {
      case 0: // The Fool: Sun, cliff edge, white rose & celestial circle
        return (
          <g>
            <circle cx="132" cy="72" r="20" stroke="#D8BD83" strokeWidth="1.5" />
            <path d="M132 42 V48 M132 96 V102 M102 72 H108 M156 72 H162 M111 51 L115 55 M149 89 L153 93 M153 51 L149 55 M115 89 L111 93" stroke="#D8BD83" strokeWidth="1.3" />
            <path d="M36 200 L88 152 L116 178 L164 200" stroke="#B8A5D6" strokeWidth="1.4" fill="rgba(184,165,214,0.08)" />
            <circle cx="88" cy="112" r="14" stroke="#F5F0EA" strokeWidth="1.3" />
            <path d="M88 98 C96 105, 96 119, 88 126 C80 119, 80 105, 88 98 Z" stroke="#D8BD83" strokeWidth="1.2" fill="rgba(216,189,131,0.12)" />
            <path d="M74 112 H102" stroke="#D8BD83" strokeWidth="1" />
          </g>
        );
      case 1: // The Magician: Lemniscate infinity, wand, cup, sword, pentacle
        return (
          <g>
            <path d="M74 72 C74 60, 96 60, 100 72 C104 84, 126 84, 126 72 C126 60, 104 60, 100 72 C96 84, 74 84, 74 72 Z" stroke="#D8BD83" strokeWidth="1.6" fill="none" />
            <line x1="100" y1="95" x2="100" y2="178" stroke="#F5F0EA" strokeWidth="1.6" />
            <polygon points="100,88 105,98 95,98" fill="#D8BD83" />
            <circle cx="60" cy="136" r="11" stroke="#D8BD83" strokeWidth="1.3" />
            <path d="M60 125 L63 134 L71 134 L65 139 L67 146 L60 142 L53 146 L55 139 L49 134 L57 134 Z" stroke="#D8BD83" strokeWidth="1" fill="none" />
            <path d="M128 125 H152 L144 142 H136 Z M140 142 V151 M132 151 H148" stroke="#B8A5D6" strokeWidth="1.3" fill="none" />
            <path d="M56 178 H144" stroke="#D8BD83" strokeWidth="1.2" />
          </g>
        );
      case 2: // The High Priestess: Pillars B & J, veil, crescent moon
        return (
          <g>
            <rect x="44" y="64" width="18" height="128" stroke="#B8A5D6" strokeWidth="1.4" fill="rgba(184,165,214,0.08)" />
            <rect x="138" y="64" width="18" height="128" stroke="#D8BD83" strokeWidth="1.4" fill="rgba(216,189,131,0.08)" />
            <text x="53" y="132" textAnchor="middle" fill="#B8A5D6" fontSize="11" fontFamily="Cinzel, serif">B</text>
            <text x="147" y="132" textAnchor="middle" fill="#D8BD83" fontSize="11" fontFamily="Cinzel, serif">J</text>
            <circle cx="100" cy="96" r="18" stroke="#F5F0EA" strokeWidth="1.4" />
            <path d="M84 152 A20 20 0 0 0 116 152 A16 16 0 0 1 84 152 Z" fill="#D8BD83" opacity="0.85" />
            <line x1="62" y1="74" x2="138" y2="74" stroke="#D8BD83" strokeWidth="1" strokeDasharray="3 3" />
          </g>
        );
      case 3: // The Empress: Crown of 12 stars, Venus glyph, wheat
        return (
          <g>
            <path d="M58 84 Q100 58 142 84" stroke="#D8BD83" strokeWidth="1.3" fill="none" />
            {[0, 1, 2, 3, 4].map((i) => (
              <circle key={i} cx={66 + i * 17} cy={70 - (i === 2 ? 7 : i === 1 || i === 3 ? 4 : 0)} r="2.2" fill="#F5F0EA" />
            ))}
            <circle cx="100" cy="116" r="22" stroke="#D8BD83" strokeWidth="1.6" fill="rgba(216,189,131,0.08)" />
            <line x1="100" y1="138" x2="100" y2="178" stroke="#D8BD83" strokeWidth="1.6" />
            <line x1="84" y1="158" x2="116" y2="158" stroke="#D8BD83" strokeWidth="1.6" />
            <path d="M62 182 Q72 152 80 134 M138 182 Q128 152 120 134" stroke="#B8A5D6" strokeWidth="1.2" fill="none" />
          </g>
        );
      case 4: // The Emperor: Throne geometry, Ankh scepter, mountain peaks
        return (
          <g>
            <polygon points="36,192 78,128 110,164 136,120 164,192" stroke="#B8A5D6" strokeWidth="1.3" fill="rgba(184,165,214,0.07)" />
            <circle cx="100" cy="86" r="15" stroke="#D8BD83" strokeWidth="1.8" />
            <line x1="100" y1="101" x2="100" y2="162" stroke="#D8BD83" strokeWidth="1.8" />
            <line x1="78" y1="118" x2="122" y2="118" stroke="#D8BD83" strokeWidth="1.8" />
            <path d="M56 76 C56 64, 72 64, 72 76 M128 76 C128 64, 144 64, 144 76" stroke="#F5F0EA" strokeWidth="1.3" fill="none" />
          </g>
        );
      case 5: // The Hierophant: Crossed keys & triple crown
        return (
          <g>
            <line x1="100" y1="54" x2="100" y2="128" stroke="#D8BD83" strokeWidth="1.6" />
            <line x1="84" y1="70" x2="116" y2="70" stroke="#D8BD83" strokeWidth="1.4" />
            <line x1="78" y1="86" x2="122" y2="86" stroke="#D8BD83" strokeWidth="1.4" />
            <line x1="72" y1="102" x2="128" y2="102" stroke="#D8BD83" strokeWidth="1.4" />
            <line x1="68" y1="180" x2="132" y2="130" stroke="#F5F0EA" strokeWidth="1.5" />
            <line x1="132" y1="180" x2="68" y2="130" stroke="#B8A5D6" strokeWidth="1.5" />
            <circle cx="64" cy="183" r="8" stroke="#F5F0EA" strokeWidth="1.4" />
            <circle cx="136" cy="183" r="8" stroke="#B8A5D6" strokeWidth="1.4" />
          </g>
        );
      case 6: // The Lovers: Twin circles uniting beneath radiant sun
        return (
          <g>
            <circle cx="100" cy="72" r="14" stroke="#D8BD83" strokeWidth="1.4" fill="rgba(216,189,131,0.16)" />
            <path d="M100 48 V54 M100 90 V96 M76 72 H82 M118 72 H124" stroke="#D8BD83" strokeWidth="1.3" />
            <circle cx="82" cy="140" r="28" stroke="#B8A5D6" strokeWidth="1.5" fill="rgba(184,165,214,0.08)" />
            <circle cx="118" cy="140" r="28" stroke="#D8BD83" strokeWidth="1.5" fill="rgba(216,189,131,0.08)" />
            <path d="M100 120 Q106 140 100 160 Q94 140 100 120 Z" fill="#F5F0EA" opacity="0.65" />
          </g>
        );
      case 7: // The Chariot: Star canopy, winged wheel, twin crescents
        return (
          <g>
            <path d="M48 74 H152 L144 106 H56 Z" stroke="#D8BD83" strokeWidth="1.3" fill="rgba(216,189,131,0.08)" />
            <circle cx="100" cy="142" r="26" stroke="#D8BD83" strokeWidth="1.6" />
            <circle cx="100" cy="142" r="8" stroke="#F5F0EA" strokeWidth="1.3" />
            <path d="M100 116 V168 M74 142 H126 M82 124 L118 160 M118 124 L82 160" stroke="#D8BD83" strokeWidth="1" />
            <path d="M44 134 C54 126, 62 128, 72 136 M156 134 C146 126, 138 128, 128 136" stroke="#B8A5D6" strokeWidth="1.4" fill="none" />
          </g>
        );
      case 8: // Strength: Infinity above gentle flame & lion solar crest
        return (
          <g>
            <path d="M74 68 C74 56, 96 56, 100 68 C104 80, 126 80, 126 68 C126 56, 104 56, 100 68 C96 80, 74 80, 74 68 Z" stroke="#D8BD83" strokeWidth="1.5" fill="none" />
            <circle cx="100" cy="134" r="32" stroke="#D8BD83" strokeWidth="1.4" strokeDasharray="4 3" />
            <circle cx="100" cy="134" r="21" stroke="#F5F0EA" strokeWidth="1.5" fill="rgba(216,189,131,0.1)" />
            <path d="M100 114 C112 128, 112 142, 100 152 C88 142, 88 128, 100 114 Z" stroke="#D8BD83" strokeWidth="1.3" fill="rgba(216,189,131,0.22)" />
          </g>
        );
      case 9: // The Hermit: Mountain summit & six-pointed star lantern
        return (
          <g>
            <polygon points="36,194 100,118 164,194" stroke="#B8A5D6" strokeWidth="1.4" fill="rgba(184,165,214,0.08)" />
            <line x1="100" y1="54" x2="100" y2="70" stroke="#D8BD83" strokeWidth="1.5" />
            <polygon points="84,70 116,70 122,108 78,108" stroke="#D8BD83" strokeWidth="1.5" fill="rgba(216,189,131,0.1)" />
            <polygon points="100,77 110,95 90,95" stroke="#F5F0EA" strokeWidth="1.1" fill="none" />
            <polygon points="100,101 110,83 90,83" stroke="#F5F0EA" strokeWidth="1.1" fill="none" />
          </g>
        );
      case 10: // Wheel of Fortune: 8-spoke celestial wheel
        return (
          <g>
            <circle cx="100" cy="126" r="46" stroke="#D8BD83" strokeWidth="1.6" />
            <circle cx="100" cy="126" r="32" stroke="#B8A5D6" strokeWidth="1.2" />
            <circle cx="100" cy="126" r="10" stroke="#F5F0EA" strokeWidth="1.4" fill="rgba(216,189,131,0.2)" />
            <path d="M100 80 V172 M54 126 H146 M67 93 L133 159 M133 93 L67 159" stroke="#D8BD83" strokeWidth="1.1" />
            <circle cx="54" cy="70" r="4" fill="#B8A5D6" />
            <circle cx="146" cy="70" r="4" fill="#B8A5D6" />
            <circle cx="54" cy="182" r="4" fill="#D8BD83" />
            <circle cx="146" cy="182" r="4" fill="#D8BD83" />
          </g>
        );
      case 11: // Justice: Upright sword & balanced golden scales
        return (
          <g>
            <line x1="100" y1="54" x2="100" y2="184" stroke="#F5F0EA" strokeWidth="1.8" />
            <line x1="84" y1="162" x2="116" y2="162" stroke="#D8BD83" strokeWidth="2" />
            <line x1="56" y1="96" x2="144" y2="96" stroke="#D8BD83" strokeWidth="1.6" />
            <path d="M56 96 L44 134 H68 Z M144 96 L132 134 H156 Z" stroke="#B8A5D6" strokeWidth="1.2" fill="none" />
            <path d="M40 134 Q56 146 72 134 M128 134 Q144 146 160 134" stroke="#D8BD83" strokeWidth="1.5" fill="rgba(216,189,131,0.14)" />
          </g>
        );
      case 12: // The Hanged Man: Living branch & inverted haloed triangle
        return (
          <g>
            <line x1="46" y1="74" x2="154" y2="74" stroke="#D8BD83" strokeWidth="2" />
            <path d="M56 74 Q64 62 72 74 M128 74 Q136 62 144 74" stroke="#B8A5D6" strokeWidth="1.2" fill="none" />
            <line x1="100" y1="74" x2="100" y2="154" stroke="#F5F0EA" strokeWidth="1.5" />
            <polygon points="74,116 126,116 100,152" stroke="#B8A5D6" strokeWidth="1.3" fill="rgba(184,165,214,0.08)" />
            <circle cx="100" cy="168" r="14" stroke="#D8BD83" strokeWidth="1.5" />
            <circle cx="100" cy="168" r="22" stroke="#D8BD83" strokeWidth="0.9" strokeDasharray="3 3" />
          </g>
        );
      case 13: // Death: Five-petal white mystic rose & sunrise between towers
        return (
          <g>
            <rect x="48" y="132" width="18" height="58" stroke="#B8A5D6" strokeWidth="1.3" />
            <rect x="134" y="132" width="18" height="58" stroke="#B8A5D6" strokeWidth="1.3" />
            <path d="M74 190 A26 26 0 0 1 126 190" stroke="#D8BD83" strokeWidth="1.5" fill="rgba(216,189,131,0.18)" />
            <circle cx="100" cy="96" r="24" stroke="#F5F0EA" strokeWidth="1.3" />
            {[0, 72, 144, 216, 288].map((deg) => (
              <ellipse
                key={deg}
                cx="100"
                cy="82"
                rx="7"
                ry="13"
                transform={`rotate(${deg} 100 96)`}
                stroke="#D8BD83"
                strokeWidth="1.2"
                fill="rgba(216,189,131,0.12)"
              />
            ))}
          </g>
        );
      case 14: // Temperance: Two chalices pouring flowing starlight water
        return (
          <g>
            <path d="M54 78 H84 L74 102 H64 Z M69 102 V118 M60 118 H78" stroke="#D8BD83" strokeWidth="1.4" fill="rgba(216,189,131,0.1)" />
            <path d="M116 144 H146 L136 168 H126 Z M131 168 V184 M122 184 H140" stroke="#D8BD83" strokeWidth="1.4" fill="rgba(216,189,131,0.1)" />
            <path d="M76 94 C108 98, 92 138, 124 152" stroke="#F5F0EA" strokeWidth="1.8" fill="none" />
            <path d="M72 98 C104 104, 88 144, 120 156" stroke="#B8A5D6" strokeWidth="1.2" strokeDasharray="4 3" fill="none" />
            <polygon points="100,66 112,86 88,86" stroke="#B8A5D6" strokeWidth="1.1" fill="none" />
          </g>
        );
      case 15: // The Devil: Inverted pentagram, obsidian stone & broken chain link
        return (
          <g>
            <circle cx="100" cy="108" r="34" stroke="#B8A5D6" strokeWidth="1.3" />
            <polygon
              points="100,140 80,82 128,118 72,118 120,82"
              stroke="#D8BD83"
              strokeWidth="1.4"
              fill="rgba(216,189,131,0.08)"
            />
            <ellipse cx="76" cy="168" rx="14" ry="8" stroke="#F5F0EA" strokeWidth="1.4" />
            <ellipse cx="124" cy="168" rx="14" ry="8" stroke="#F5F0EA" strokeWidth="1.4" />
            <path d="M90 168 H96 M104 168 H110" stroke="#D8BD83" strokeWidth="1.6" />
          </g>
        );
      case 16: // The Tower: Tall stone tower, lightning bolt, falling crown
        return (
          <g>
            <rect x="78" y="96" width="44" height="92" stroke="#B8A5D6" strokeWidth="1.5" fill="rgba(184,165,214,0.08)" />
            <path d="M74 96 H126 M92 128 H108 M92 154 H108" stroke="#D8BD83" strokeWidth="1.2" />
            <path d="M138 52 L106 86 L122 90 L88 124" stroke="#F5F0EA" strokeWidth="2" fill="none" />
            <path d="M64 74 L72 60 L82 70 L92 58 L98 74 Z" stroke="#D8BD83" strokeWidth="1.3" fill="rgba(216,189,131,0.16)" transform="rotate(-22 80 66)" />
          </g>
        );
      case 17: // The Star: Large 8-pointed star surrounded by 7 smaller stars & ripples
        return (
          <g>
            <path
              d="M100 66 L106 96 L136 102 L106 108 L100 138 L94 108 L64 102 L94 96 Z"
              stroke="#D8BD83"
              strokeWidth="1.5"
              fill="rgba(216,189,131,0.18)"
            />
            {[
              [56, 72],
              [144, 72],
              [48, 126],
              [152, 126],
              [70, 60],
              [130, 60],
              [100, 52]
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="2.6" fill="#F5F0EA" />
            ))}
            <path d="M46 168 Q73 156 100 168 T154 168" stroke="#B8A5D6" strokeWidth="1.4" fill="none" />
            <path d="M58 182 Q80 172 100 182 T142 182" stroke="#D8BD83" strokeWidth="1.2" fill="none" />
          </g>
        );
      case 18: // The Moon: Full & crescent moon reflecting over winding path and twin towers
        return (
          <g>
            <circle cx="100" cy="84" r="24" stroke="#D8BD83" strokeWidth="1.5" fill="rgba(216,189,131,0.1)" />
            <path d="M96 62 A20 20 0 0 0 96 106 A15 20 0 0 1 96 62 Z" fill="#F5F0EA" opacity="0.7" />
            <rect x="44" y="122" width="16" height="44" stroke="#B8A5D6" strokeWidth="1.2" />
            <rect x="140" y="122" width="16" height="44" stroke="#B8A5D6" strokeWidth="1.2" />
            <path d="M100 192 C86 174, 118 158, 100 136" stroke="#D8BD83" strokeWidth="1.5" fill="none" />
            <path d="M44 182 H156" stroke="#B8A5D6" strokeWidth="1" strokeDasharray="4 4" />
          </g>
        );
      case 19: // The Sun: Radiant solar disc with 12 alternating straight/wavy rays
        return (
          <g>
            <circle cx="100" cy="112" r="26" stroke="#D8BD83" strokeWidth="1.8" fill="rgba(216,189,131,0.22)" />
            <circle cx="100" cy="112" r="14" stroke="#F5F0EA" strokeWidth="1" />
            {Array.from({ length: 12 }).map((_, i) => (
              <line
                key={i}
                x1="100"
                y1="78"
                x2="100"
                y2={i % 2 === 0 ? '56' : '64'}
                transform={`rotate(${i * 30} 100 112)`}
                stroke={i % 2 === 0 ? '#D8BD83' : '#F5F0EA'}
                strokeWidth="1.4"
              />
            ))}
            <path d="M52 178 Q76 164 100 178 T148 178" stroke="#D8BD83" strokeWidth="1.3" fill="none" />
          </g>
        );
      case 20: // Judgement: Celestial trumpet rays & rising wings
        return (
          <g>
            <polygon points="100,56 112,92 88,92" stroke="#D8BD83" strokeWidth="1.4" fill="rgba(216,189,131,0.16)" />
            <line x1="82" y1="92" x2="118" y2="92" stroke="#F5F0EA" strokeWidth="1.5" />
            <path d="M100 96 V152 M84 124 H116" stroke="#D8BD83" strokeWidth="1.5" />
            <path d="M44 148 Q72 126 92 152 M156 148 Q128 126 108 152" stroke="#B8A5D6" strokeWidth="1.5" fill="none" />
            <path d="M52 178 H148" stroke="#D8BD83" strokeWidth="1.2" />
          </g>
        );
      case 21: // The World: Laurel wreath ellipse & four cosmic anchors
      default:
        return (
          <g>
            <ellipse cx="100" cy="124" rx="34" ry="48" stroke="#D8BD83" strokeWidth="1.8" fill="rgba(216,189,131,0.08)" />
            <ellipse cx="100" cy="124" rx="26" ry="40" stroke="#B8A5D6" strokeWidth="1" strokeDasharray="4 3" />
            <path d="M100 98 L108 124 L100 150 L92 124 Z" stroke="#F5F0EA" strokeWidth="1.4" fill="rgba(245,240,234,0.15)" />
            {[
              [48, 66],
              [152, 66],
              [48, 182],
              [152, 182]
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="6" stroke="#D8BD83" strokeWidth="1.3" />
            ))}
          </g>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 200 240"
      className={`h-full w-full select-none ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`cardGlow-${cardId}`} cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#2A214A" />
          <stop offset="100%" stopColor="#120E24" />
        </radialGradient>
      </defs>
      <rect width="200" height="240" rx="10" fill={`url(#cardGlow-${cardId})`} />
      {/* Outer & inner gold filigree frame */}
      <rect x="8" y="8" width="184" height="224" rx="7" stroke="#D8BD83" strokeWidth="1.1" strokeOpacity="0.65" />
      <rect x="14" y="14" width="172" height="212" rx="5" stroke="#D8BD83" strokeWidth="0.65" strokeOpacity="0.35" />
      {/* Corner celestial ticks */}
      <circle cx="22" cy="22" r="1.8" fill="#D8BD83" />
      <circle cx="178" cy="22" r="1.8" fill="#D8BD83" />
      <circle cx="22" cy="218" r="1.8" fill="#D8BD83" />
      <circle cx="178" cy="218" r="1.8" fill="#D8BD83" />
      {/* Arch framing */}
      <path d="M32 204 V82 A68 68 0 0 1 168 82 V204 Z" stroke="#D8BD83" strokeWidth="0.75" strokeOpacity="0.32" />
      {renderSymbol(cardId)}
    </svg>
  );
};
