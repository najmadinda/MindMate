import React from 'react';

export type MascotMood =
  | 'wave'
  | 'listen'
  | 'think'
  | 'breathe'
  | 'grow'
  | 'rest'
  | 'hug';

interface MascotProps {
  mood?: MascotMood;
  size?: number;
  className?: string;
  bodyColor?: string;
  shadowColor?: string;
  decorative?: boolean;
}

/**
 * Original MindMate companion mascot: a soft squishy cloud-pebble buddy
 * with a tiny mint sprout on top, inspired by the pastel moodboard energy.
 * Purely decorative/accompanying — never a chatbot persona or guilt trigger.
 */
export const Mascot: React.FC<MascotProps> = ({
  mood = 'wave',
  size = 128,
  className = '',
  bodyColor = '#B8A5FF',
  shadowColor = '#9B84F5',
  decorative = true,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 156"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden={decorative}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : 'Maskot MindMate'}
    >
      {/* Subtle floating sparkles / accents */}
      {(mood === 'wave' || mood === 'grow') && (
        <g>
          <path
            d="M132 28L134.5 34.5L141 37L134.5 39.5L132 46L129.5 39.5L123 37L129.5 34.5L132 28Z"
            fill="#FFE27A"
          />
          <circle cx="28" cy="40" r="4.5" fill="#B0EED2" />
          <circle cx="140" cy="64" r="3.5" fill="#FFC2D5" />
        </g>
      )}
      {mood === 'listen' && (
        <g>
          <path
            d="M128 36C128 31.8 133.5 30 136 34C138.5 30 144 31.8 144 36C144 41.2 136 45.8 136 45.8C136 45.8 128 41.2 128 36Z"
            fill="#FF9BB9"
          />
          <circle cx="26" cy="54" r="4" fill="#FFE27A" />
        </g>
      )}
      {mood === 'think' && (
        <g>
          <circle cx="128" cy="36" r="5" fill="#BBDFFF" />
          <circle cx="140" cy="24" r="8" fill="#DCEEFF" />
          <circle cx="28" cy="48" r="3.5" fill="#FFE27A" />
        </g>
      )}
      {mood === 'breathe' && (
        <g opacity="0.9">
          <circle cx="30" cy="44" r="5" fill="#BBDFFF" />
          <circle cx="132" cy="42" r="6" fill="#B0EED2" />
          <circle cx="124" cy="28" r="3" fill="#FFE27A" />
        </g>
      )}
      {mood === 'rest' && (
        <g>
          <circle cx="124" cy="32" r="4" fill="#D8CEFF" />
          <circle cx="137" cy="26" r="3" fill="#FFE27A" />
          <circle cx="26" cy="56" r="4" fill="#FFC2D5" />
        </g>
      )}

      {/* Ground soft oval shadow */}
      <ellipse cx="80" cy="142" rx="46" ry="8" fill="#1E1B3A" opacity="0.08" />

      {/* Sprout stem & two rounded leaves on top */}
      <g className={mood === 'grow' ? 'origin-[80px_42px] animate-wiggle-soft' : ''}>
        <path
          d="M80 42C80 34 80 28 82 22"
          stroke="#2E9E70"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M81 26C73 16 58 17 57 26C56 34 70 35 81 26Z"
          fill="#7CE2B6"
          stroke="#1E1B3A"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M82 23C88 11 103 10 105 19C107 28 93 32 82 23Z"
          fill="#5AD6A3"
          stroke="#1E1B3A"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </g>

      {/* Main squishy cloud-pebble body */}
      <path
        d="M42 126C28 122 20 109 22 94C18 82 24 68 35 63C38 48 52 38 69 40C76 35 89 35 96 41C112 40 126 51 128 66C138 72 142 86 137 98C139 112 130 124 116 127C108 136 93 139 80 137C67 139 51 135 42 126Z"
        fill={bodyColor}
        stroke="#1E1B3A"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      {/* Soft lower belly tint */}
      <path
        d="M44 121C55 131 68 133 80 132C93 133 106 130 117 121C126 117 131 109 131 100C125 114 107 123 80 123C54 123 36 114 29 99C29 109 35 117 44 121Z"
        fill={shadowColor}
        opacity="0.45"
      />

      {/* Subtle highlight patch on top-left */}
      <ellipse
        cx="54"
        cy="56"
        rx="11"
        ry="5.5"
        transform="rotate(-24 54 56)"
        fill="#FFFFFF"
        opacity="0.48"
      />

      {/* Little rounded arms depending on mood */}
      {mood === 'wave' && (
        <>
          <path
            d="M27 94C18 89 15 79 20 73C24 69 30 73 32 82"
            fill={bodyColor}
            stroke="#1E1B3A"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M132 94C141 97 143 106 136 110C132 112 127 109 125 104"
            fill={bodyColor}
            stroke="#1E1B3A"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}

      {mood === 'hug' && (
        <>
          <path
            d="M44 101C52 110 64 111 71 104"
            stroke="#1E1B3A"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M116 101C108 110 96 111 89 104"
            stroke="#1E1B3A"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </>
      )}

      {/* Rosy pastel cheeks */}
      <ellipse cx="52" cy="96" rx="9" ry="5.5" fill="#FFABC4" opacity="0.82" />
      <ellipse cx="108" cy="96" rx="9" ry="5.5" fill="#FFABC4" opacity="0.82" />

      {/* Eyes + mouth by mood */}
      {mood === 'breathe' && (
        <g>
          <path
            d="M54 84C58 78 66 78 70 84"
            stroke="#1E1B3A"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M90 84C94 78 102 78 106 84"
            stroke="#1E1B3A"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M73 96C76 99 84 99 87 96"
            stroke="#1E1B3A"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </g>
      )}

      {mood === 'rest' && (
        <g>
          <path
            d="M55 83C59 88 65 88 69 83"
            stroke="#1E1B3A"
            strokeWidth="3.8"
            strokeLinecap="round"
          />
          <path
            d="M91 83C95 88 101 88 105 83"
            stroke="#1E1B3A"
            strokeWidth="3.8"
            strokeLinecap="round"
          />
          <circle cx="80" cy="97" r="3.5" fill="#1E1B3A" />
        </g>
      )}

      {mood === 'think' && (
        <g>
          <circle cx="63" cy="81" r="11" fill="#FFFFFF" stroke="#1E1B3A" strokeWidth="3" />
          <circle cx="97" cy="81" r="11" fill="#FFFFFF" stroke="#1E1B3A" strokeWidth="3" />
          <circle cx="66" cy="77" r="5.5" fill="#1E1B3A" />
          <circle cx="100" cy="77" r="5.5" fill="#1E1B3A" />
          <circle cx="68.5" cy="75" r="2" fill="#FFFFFF" />
          <circle cx="102.5" cy="75" r="2" fill="#FFFFFF" />
          <path
            d="M74 97C78 95 83 96 86 98"
            stroke="#1E1B3A"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </g>
      )}

      {(mood === 'wave' || mood === 'listen' || mood === 'grow' || mood === 'hug') && (
        <g>
          <circle cx="62" cy="81" r="11.5" fill="#FFFFFF" stroke="#1E1B3A" strokeWidth="3" />
          <circle cx="98" cy="81" r="11.5" fill="#FFFFFF" stroke="#1E1B3A" strokeWidth="3" />
          <circle cx={mood === 'listen' ? 63 : 64} cy="82" r="6" fill="#1E1B3A" />
          <circle cx={mood === 'listen' ? 99 : 96} cy="82" r="6" fill="#1E1B3A" />
          <circle cx="66" cy="79" r="2.2" fill="#FFFFFF" />
          <circle cx="98" cy="79" r="2.2" fill="#FFFFFF" />
          {mood === 'listen' ? (
            <path
              d="M73 96C76.5 100 83.5 100 87 96"
              stroke="#1E1B3A"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          ) : (
            <path
              d="M71 95C73.5 103 86.5 103 89 95Z"
              fill="#FF8FAB"
              stroke="#1E1B3A"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
          )}
        </g>
      )}

      {/* Cute little feet */}
      <ellipse cx="64" cy="134" rx="10" ry="6" fill={shadowColor} stroke="#1E1B3A" strokeWidth="3" />
      <ellipse cx="96" cy="134" rx="10" ry="6" fill={shadowColor} stroke="#1E1B3A" strokeWidth="3" />
    </svg>
  );
};
