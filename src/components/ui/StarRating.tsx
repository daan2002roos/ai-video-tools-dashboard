interface StarRatingProps {
  value: number
  max?: number
  size?: 'sm' | 'md'
  showValue?: boolean
}

export function StarRating({ value, max = 5, size = 'sm', showValue = true }: StarRatingProps) {
  const starSize = size === 'sm' ? 12 : 16
  const stars = []

  for (let i = 1; i <= max; i++) {
    const fill = Math.min(1, Math.max(0, value - (i - 1)))
    stars.push(
      <svg
        key={i}
        width={starSize}
        height={starSize}
        viewBox="0 0 16 16"
        className="flex-shrink-0"
      >
        <defs>
          <linearGradient id={`star-grad-${i}-${value}`} x1="0" x2="1" y1="0" y2="0">
            <stop offset={`${fill * 100}%`} stopColor="#facc15" />
            <stop offset={`${fill * 100}%`} stopColor="#374151" />
          </linearGradient>
        </defs>
        <path
          d="M8 1l1.83 3.7 4.09.6-2.96 2.88.7 4.07L8 10.26l-3.66 1.99.7-4.07L2.08 5.3l4.09-.6z"
          fill={`url(#star-grad-${i}-${value})`}
        />
      </svg>
    )
  }

  return (
    <span className="inline-flex items-center gap-0.5">
      {stars}
      {showValue && (
        <span className={`ml-1 font-medium tabular-nums ${size === 'sm' ? 'text-xs' : 'text-sm'} text-gray-600 dark:text-gray-400`}>
          {value.toFixed(1)}
        </span>
      )}
    </span>
  )
}
