interface ToolFeatureListProps {
  features: string[]
  useCases: string[]
}

export function ToolFeatureList({ features, useCases }: ToolFeatureListProps) {
  return (
    <div className="space-y-4">
      <div>
        <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
          Key Features
        </h4>
        <ul className="space-y-1.5">
          {features.map(f => (
            <li key={f} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
              <svg className="text-teal-500 mt-0.5 shrink-0" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              {f}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
          Use Cases
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {useCases.map(uc => (
            <span
              key={uc}
              className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300"
            >
              {uc}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
