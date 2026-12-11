export interface TrioSvgProps {
  variant?: 'bust' | 'full'
  className?: string
  title?: string
}

export function TrioTaraSvg({
  variant = 'full',
  className = 'h-32 w-auto',
  title = 'Tara — curious mountain explorer',
}: TrioSvgProps) {
  const isBust = variant === 'bust'
  const viewBox = isBust ? '0 0 120 112' : '0 0 120 165'

  return (
    <svg
      viewBox={viewBox}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
      className={className}
    >
      <g className="origin-bottom transition-transform duration-300 ease-out group-hover/trio:-rotate-2 motion-reduce:transition-none motion-reduce:transform-none">
        {/* Back Hair */}
        <path
          d="M32 58C26 68 25 82 32 90H88C95 82 94 68 88 58H32Z"
          fill="#2D1E16"
          stroke="#11321B"
          strokeWidth="2.2"
        />

        {/* Beanie Top Pom-Pom */}
        <circle cx="60" cy="14" r="9.5" fill="#FAF6EE" stroke="#11321B" strokeWidth="2.2" />
        <path d="M55 11C57 9 62 9 65 11" stroke="#D8D0C0" strokeWidth="1.4" strokeLinecap="round" />

        {/* Red & Cream Zig-Zag Beanie Dome */}
        <path
          d="M27 50C27 28 42 18 60 18C78 18 93 28 93 50H27Z"
          fill="#A93226"
          stroke="#11321B"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Beanie Zig-Zag Knit Band */}
        <path
          d="M32 39L39 32L46 39L53 32L60 39L67 32L74 39L81 32L88 39"
          stroke="#FAF6EE"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="46" cy="27" r="1.7" fill="#FAF6EE" />
        <circle cx="60" cy="25" r="1.7" fill="#FAF6EE" />
        <circle cx="74" cy="27" r="1.7" fill="#FAF6EE" />

        {/* Cream Ribbed Brim */}
        <rect
          x="24"
          y="44"
          width="72"
          height="12"
          rx="6"
          fill="#FAF6EE"
          stroke="#11321B"
          strokeWidth="2.2"
        />
        <path
          d="M36 45V55M48 45V55M60 45V55M72 45V55M84 45V55"
          stroke="#D8D0C0"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Earflaps & Hanging Pom-Poms */}
        <path
          d="M26 53C23 64 25 75 31 79C35 79 36 68 35 55Z"
          fill="#A93226"
          stroke="#11321B"
          strokeWidth="2"
        />
        <path
          d="M94 53C97 64 95 75 89 79C85 79 84 68 85 55Z"
          fill="#A93226"
          stroke="#11321B"
          strokeWidth="2"
        />
        <circle cx="30" cy="84" r="4.5" fill="#FAF6EE" stroke="#11321B" strokeWidth="1.8" />
        <circle cx="90" cy="84" r="4.5" fill="#FAF6EE" stroke="#11321B" strokeWidth="1.8" />

        {/* Warm Face */}
        <ellipse cx="60" cy="69" rx="25" ry="21" fill="#F4C7A1" stroke="#11321B" strokeWidth="2.2" />

        {/* Bangs */}
        <path
          d="M35 58C42 52 50 53 56 61C58 55 64 52 71 58C77 53 82 55 85 60C82 50 72 47 60 47C48 47 38 51 35 58Z"
          fill="#3A261B"
        />

        {/* Big Curious Brown Eyes + Catchlights */}
        <circle cx="48" cy="68" r="5.2" fill="#2A1B12" />
        <circle cx="46.3" cy="66.2" r="1.9" fill="#FAF6EE" />
        <circle cx="50" cy="69.5" r="0.9" fill="#FAF6EE" />

        <circle cx="72" cy="68" r="5.2" fill="#2A1B12" />
        <circle cx="70.3" cy="66.2" r="1.9" fill="#FAF6EE" />
        <circle cx="74" cy="69.5" r="0.9" fill="#FAF6EE" />

        {/* Eyebrows */}
        <path d="M43 60C46 58.5 50 58.5 52 60" stroke="#2A1B12" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M68 60C70 58.5 74 58.5 77 60" stroke="#2A1B12" strokeWidth="1.8" strokeLinecap="round" />

        {/* Rosy Cheeks & Cute Smile */}
        <ellipse cx="41.5" cy="75" rx="4.5" ry="2.6" fill="#E48D7A" opacity="0.72" />
        <ellipse cx="78.5" cy="75" rx="4.5" ry="2.6" fill="#E48D7A" opacity="0.72" />
        <circle cx="60" cy="73.5" r="1.3" fill="#C98A63" />
        <path
          d="M54 78.5C57 81.5 63 81.5 66 78.5"
          stroke="#6A3422"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Jacket + Sherpa Collar (visible in both bust & full) */}
        <path
          d="M36 90C36 86 46 84 60 84C74 84 84 86 84 90L89 124C89 127 86 129 82 129H38C34 129 31 127 31 124L36 90Z"
          fill="#A93226"
          stroke="#11321B"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Inner Mustard Turtleneck */}
        <path d="M51 85H69L65 95H55L51 85Z" fill="#D49A3A" stroke="#11321B" strokeWidth="1.6" />
        {/* Fluffy Cream Sherpa Collar */}
        <path
          d="M38 88C38 84 44 83 49 87C52 91 56 93 60 93C64 93 68 91 71 87C76 83 82 84 82 88C82 94 74 98 60 98C46 98 38 94 38 88Z"
          fill="#FAF6EE"
          stroke="#11321B"
          strokeWidth="2"
        />
        {/* Jacket Zipper & Cream Zig-Zag Trim */}
        <line x1="60" y1="98" x2="60" y2="124" stroke="#FAF6EE" strokeWidth="1.8" />
        <path
          d="M35 106L41 102L47 106L53 102M67 102L73 106L79 102L85 106"
          stroke="#FAF6EE"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Raised Curious Waving Mitten (right side near cheek) */}
        <path
          d="M84 96L93 84"
          stroke="#A93226"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M84 96L93 84"
          stroke="#11321B"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.25"
        />
        <ellipse
          cx="95"
          cy="79"
          rx="6.5"
          ry="8"
          transform="rotate(-12 95 79)"
          fill="#8E7B68"
          stroke="#11321B"
          strokeWidth="2"
        />
        <path d="M90 80C88 78 88 75 91 75" stroke="#11321B" strokeWidth="1.8" strokeLinecap="round" />

        {!isBust && (
          <>
            {/* Left Arm + Mitten */}
            <path d="M35 94L24 114" stroke="#A93226" strokeWidth="9.5" strokeLinecap="round" />
            <ellipse
              cx="22"
              cy="118"
              rx="6.5"
              ry="7.5"
              transform="rotate(20 22 118)"
              fill="#8E7B68"
              stroke="#11321B"
              strokeWidth="2"
            />
            {/* Sherpa Jacket Hem */}
            <rect
              x="31"
              y="122"
              width="58"
              height="7.5"
              rx="3.75"
              fill="#FAF6EE"
              stroke="#11321B"
              strokeWidth="2"
            />
            {/* Cream Trousers */}
            <rect x="41" y="129" width="15" height="22" rx="4" fill="#E8DCCB" stroke="#11321B" strokeWidth="2.2" />
            <rect x="64" y="129" width="15" height="22" rx="4" fill="#E8DCCB" stroke="#11321B" strokeWidth="2.2" />
            {/* Brown Boots */}
            <path
              d="M39 149H56V156C56 158 54 159 51 159H41C38 159 36 157 36 154C36 151 37 149 39 149Z"
              fill="#6E4932"
              stroke="#11321B"
              strokeWidth="2.2"
            />
            <path
              d="M64 149H81C83 149 84 151 84 154C84 157 82 159 79 159H69C66 159 64 158 64 156V149Z"
              fill="#6E4932"
              stroke="#11321B"
              strokeWidth="2.2"
            />
          </>
        )}
      </g>
    </svg>
  )
}
