import type { TrioSvgProps } from './TrioTaraSvg'

export function TrioChachaSvg({
  variant = 'full',
  className = 'h-36 w-auto',
  title = 'Chacha — laughing mountain storyteller uncle',
}: TrioSvgProps) {
  const isBust = variant === 'bust'
  const viewBox = isBust ? '0 0 130 118' : '0 0 130 185'

  return (
    <svg
      viewBox={viewBox}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
      className={className}
    >
      <g className="origin-bottom transition-transform duration-300 ease-out group-hover/trio:-translate-y-1 motion-reduce:transition-none motion-reduce:transform-none">
        {/* Grey Hair Tufts */}
        <circle cx="38" cy="46" r="7" fill="#D5D2CC" stroke="#11321B" strokeWidth="2" />
        <circle cx="90" cy="46" r="7" fill="#D5D2CC" stroke="#11321B" strokeWidth="2" />

        {/* Warm Elder Face */}
        <ellipse cx="64" cy="57" rx="26" ry="24" fill="#EAA882" stroke="#11321B" strokeWidth="2.2" />

        {/* Himalayan Dhaka Topi (Colorful Geometric Pattern) */}
        <path
          d="M38 38L44 12C54 8 74 8 84 12L90 38C74 34 54 34 38 38Z"
          fill="#A93226"
          stroke="#11321B"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Dhaka Geometric Diamonds */}
        <path
          d="M42 29L49 20L56 29L64 20L72 29L79 20L86 29"
          stroke="#E2B459"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M41 35C54 31 74 31 87 35"
          stroke="#1F4E3D"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M45 24L52 24M61 24L67 24M76 24L82 24"
          stroke="#FAF6EE"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Happy Laughing Eyes & Grey Brows */}
        <path d="M44 45C48 42 54 42 57 45" stroke="#EAE6DF" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M71 45C74 42 80 42 84 45" stroke="#EAE6DF" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M46 53C49 49 54 49 57 53" stroke="#11321B" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M71 53C74 49 79 49 82 53" stroke="#11321B" strokeWidth="2.4" strokeLinecap="round" />

        {/* Nose & Joyful Laughing Mouth */}
        <path d="M64 51C67 54 67 60 62 61" stroke="#B66A48" strokeWidth="2" strokeLinecap="round" />
        <path
          d="M52 67C56 76 72 76 76 67H52Z"
          fill="#6B1E1A"
          stroke="#11321B"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M58 72C62 70 66 70 70 72" stroke="#E47B6B" strokeWidth="2.2" strokeLinecap="round" />

        {/* Big Bushy Grey Handlebar Moustache */}
        <path
          d="M64 62C56 60 46 62 41 67C46 70 55 68 64 65C73 68 82 70 87 67C82 62 72 60 64 62Z"
          fill="#E5E1D8"
          stroke="#11321B"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Mustard-Ochre Knit Sweater */}
        <path
          d="M36 86C36 81 48 79 64 79C80 79 92 81 92 86L96 136C96 140 92 142 88 142H40C36 142 32 140 32 136L36 86Z"
          fill="#C99233"
          stroke="#11321B"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Sweater Forest Green & Cream Pattern Band */}
        <path
          d="M35 104H93V114H35V104Z"
          fill="#1F4E3D"
        />
        <path
          d="M37 109L44 104L51 109L58 104L65 109L72 104L79 109L86 104L92 109"
          stroke="#FAF6EE"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M36 126L44 121L52 126L60 121L68 126L76 121L84 126L92 121"
          stroke="#FAF6EE"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Warm Striped Neck Scarf */}
        <path
          d="M42 79C50 88 78 88 86 79C88 85 84 93 74 95H54C44 93 40 85 42 79Z"
          fill="#8E6C50"
          stroke="#11321B"
          strokeWidth="2"
        />
        <path d="M51 82V94M64 84V95M77 82V94" stroke="#FAF6EE" strokeWidth="1.8" opacity="0.7" />
        {/* Scarf Hanging Tail */}
        <path
          d="M72 91L76 119H87L83 91Z"
          fill="#8E6C50"
          stroke="#11321B"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <line x1="78" y1="95" x2="81" y2="115" stroke="#FAF6EE" strokeWidth="1.8" opacity="0.65" />

        {/* Waving Storyteller Hand (Right Side) */}
        <path d="M90 92L108 77" stroke="#C99233" strokeWidth="11" strokeLinecap="round" />
        <circle cx="111" cy="73" r="7.5" fill="#EAA882" stroke="#11321B" strokeWidth="2" />
        <path d="M108 66L107 60M112 65L113 59M116 68L119 63" stroke="#11321B" strokeWidth="1.8" strokeLinecap="round" />

        {/* Gesturing Left Hand */}
        <path d="M36 93L25 110L48 113" stroke="#C99233" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="52" cy="113" rx="7.5" ry="6" fill="#EAA882" stroke="#11321B" strokeWidth="2" />

        {!isBust && (
          <>
            {/* Patched Taupe Trousers */}
            <path
              d="M40 142H88L90 171H71L64 153L57 171H38L40 142Z"
              fill="#7E6E5E"
              stroke="#11321B"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Knee Patches */}
            <rect x="42" y="153" width="11" height="9" rx="2" fill="#9E8C7A" stroke="#11321B" strokeWidth="1.4" />
            <rect x="74" y="153" width="11" height="9" rx="2" fill="#9E8C7A" stroke="#11321B" strokeWidth="1.4" />
            {/* Mountain Shoes */}
            <path
              d="M36 171H57V178C57 180 54 181 50 181H37C34 181 32 179 32 176C32 173 34 171 36 171Z"
              fill="#6A5340"
              stroke="#11321B"
              strokeWidth="2.2"
            />
            <path
              d="M71 171H92C94 171 96 173 96 176C96 179 94 181 91 181H78C74 181 71 180 71 178V171Z"
              fill="#6A5340"
              stroke="#11321B"
              strokeWidth="2.2"
            />
          </>
        )}
      </g>
    </svg>
  )
}
