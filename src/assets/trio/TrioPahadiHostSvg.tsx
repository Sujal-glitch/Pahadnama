import type { TrioSvgProps } from './TrioTaraSvg'

export function TrioPahadiHostSvg({
  variant = 'full',
  className = 'h-36 w-auto',
  title = 'Pahadi Host — expedition captain with valley route map',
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
      <g className="origin-bottom transition-transform duration-300 ease-out group-hover/trio:rotate-2 motion-reduce:transition-none motion-reduce:transform-none">
        {/* Backpack Silhouette Behind Shoulders */}
        <rect
          x="33"
          y="78"
          width="64"
          height="42"
          rx="12"
          fill="#354A3A"
          stroke="#11321B"
          strokeWidth="2"
        />

        {/* Hair Back */}
        <path
          d="M39 40C39 20 50 11 65 11C80 11 91 20 91 40V49H39V40Z"
          fill="#261C15"
          stroke="#11321B"
          strokeWidth="2.2"
        />

        {/* Face */}
        <path
          d="M42 40C42 26 52 20 65 20C78 20 88 26 88 40V52C88 66 78 75 65 75C52 75 42 66 42 52V40Z"
          fill="#E8B088"
          stroke="#11321B"
          strokeWidth="2.2"
        />

        {/* Hair Swept Front */}
        <path
          d="M41 37C45 24 56 17 69 17C80 17 88 24 89 36C83 31 75 29 66 32C58 29 48 31 41 37Z"
          fill="#261C15"
        />

        {/* Friendly Eyes & Eyebrows */}
        <path d="M49 41C52 39 57 39 59 41" stroke="#261C15" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M71 41C73 39 78 39 81 41" stroke="#261C15" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="54" cy="47" r="3.4" fill="#1F1610" />
        <circle cx="52.8" cy="45.8" r="1.2" fill="#FAF6EE" />
        <circle cx="76" cy="47" r="3.4" fill="#1F1610" />
        <circle cx="74.8" cy="45.8" r="1.2" fill="#FAF6EE" />

        {/* Light Trimmed Beard + Warm Confident Smile */}
        <path
          d="M44 55C45 67 54 74 65 74C76 74 85 67 86 55C83 62 75 67 65 67C55 67 47 62 44 55Z"
          fill="#3B2B22"
          opacity="0.78"
        />
        <path d="M57 59C60 57 70 57 73 59" stroke="#3B2B22" strokeWidth="2" strokeLinecap="round" />
        <path d="M58 63C62 66 68 66 72 63" stroke="#FAF6EE" strokeWidth="2.2" strokeLinecap="round" />

        {/* Forest-Green Mountain Jacket */}
        <path
          d="M35 84C35 78 48 75 65 75C82 75 95 78 95 84L98 138C98 141 95 143 91 143H39C35 143 32 141 32 138L35 84Z"
          fill="#1F4E3D"
          stroke="#11321B"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Jacket Collar & Dark Placket */}
        <path d="M51 76L65 92L79 76" fill="#11321B" />
        <line x1="65" y1="90" x2="65" y2="138" stroke="#11321B" strokeWidth="2.2" />

        {/* Backpack Straps */}
        <path d="M44 77L42 114" stroke="#7A6852" strokeWidth="6" strokeLinecap="round" />
        <path d="M86 77L88 114" stroke="#7A6852" strokeWidth="6" strokeLinecap="round" />

        {/* Brass Mountain Crest Badge on Chest */}
        <path
          d="M72 95L77 89L82 95H72Z"
          fill="#E2B459"
          stroke="#11321B"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />

        {/* Unfolded Valley Route Map Held in Hands */}
        <g>
          <path
            d="M27 101L52 96L78 101L103 96V124L78 129L52 124L27 129V101Z"
            fill="#FAF6EE"
            stroke="#11321B"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <line x1="52" y1="96" x2="52" y2="124" stroke="#D8D0C0" strokeWidth="1.5" />
          <line x1="78" y1="101" x2="78" y2="129" stroke="#D8D0C0" strokeWidth="1.5" />
          {/* Valley Green & Route Crimson Lines on Map */}
          <path
            d="M32 118C42 108 55 117 66 108C76 101 88 113 98 106"
            stroke="#1F4E3D"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M35 107C46 115 62 104 75 117C85 123 93 115 98 118"
            stroke="#8B261D"
            strokeWidth="1.8"
            strokeDasharray="3 2"
            strokeLinecap="round"
          />
          <circle cx="66" cy="108" r="2.5" fill="#B8862D" />
          {/* Hands Gripping Map */}
          <rect x="24" y="109" width="10" height="10" rx="4" fill="#E8B088" stroke="#11321B" strokeWidth="1.8" />
          <rect x="96" y="108" width="10" height="10" rx="4" fill="#E8B088" stroke="#11321B" strokeWidth="1.8" />
        </g>

        {!isBust && (
          <>
            {/* Dark Charcoal Trekking Trousers */}
            <path
              d="M41 143H89L89 172H70L65 154L60 172H41V143Z"
              fill="#2B302C"
              stroke="#11321B"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Hiking Boots */}
            <path
              d="M38 171H59V178C59 180 56 181 52 181H40C37 181 35 179 35 176C35 173 36 171 38 171Z"
              fill="#6C6250"
              stroke="#11321B"
              strokeWidth="2.2"
            />
            <path
              d="M70 171H91C93 171 94 173 94 176C94 179 92 181 89 181H77C73 181 70 180 70 178V171Z"
              fill="#6C6250"
              stroke="#11321B"
              strokeWidth="2.2"
            />
          </>
        )}
      </g>
    </svg>
  )
}
