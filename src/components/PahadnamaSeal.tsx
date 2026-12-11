import { BRAND } from '../data/siteConfig'

interface PahadnamaSealProps {
  size?: number
  label?: string
  className?: string
}

export function PahadnamaSeal({
  size = 112,
  label = 'PAHADNAMA CLASSIC PACKAGES · HOSTED BY PAHADIS · ',
  className = '',
}: PahadnamaSealProps) {
  const pathId = 'pahadnama-seal-ring-text'
  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full bg-parchment shadow-[0_10px_24px_-12px_rgba(17,50,27,0.3)] ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 120 120"
        width={size}
        height={size}
        aria-hidden="true"
        className="absolute inset-0"
      >
        <defs>
          <path
            id={pathId}
            d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <circle cx="60" cy="60" r="57" fill="#FAF6EE" stroke="#11321B" strokeWidth="1.5" />
        <circle
          cx="60"
          cy="60"
          r="52"
          fill="none"
          stroke="#B8862D"
          strokeWidth="1"
          strokeDasharray="3 2.5"
        />
        <circle cx="60" cy="60" r="33" fill="#FAF6EE" stroke="#D8D0C0" strokeWidth="1" />
        <text
          fill="#11321B"
          fontSize="6.7"
          fontWeight="600"
          letterSpacing="1.35"
          fontFamily="JetBrains Mono, monospace"
        >
          <textPath href={`#${pathId}`} startOffset="0%">
            {label}
          </textPath>
        </text>
      </svg>

      <img
        src={BRAND.assets.crestForestTransparent}
        alt="Pahadnama Classic Packages official seal"
        width={56}
        height={30}
        className="relative z-10 h-auto w-[46%] object-contain"
      />
    </div>
  )
}
