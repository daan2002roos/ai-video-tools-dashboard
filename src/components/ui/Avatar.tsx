import { useState } from 'react'
import type { Category } from '../../types'

const CATEGORY_COLORS: Record<string, string> = {
  'Text-to-Video':       'bg-teal-500',
  'Image-to-Video':      'bg-violet-500',
  'Avatar/Presenter':    'bg-rose-500',
  'Video Editing':       'bg-blue-500',
  'Video Enhancement':   'bg-orange-500',
  'Content Repurposing': 'bg-green-500',
  'AI Voiceover':        'bg-yellow-500',
  'VFX':                 'bg-pink-500',
}

interface AvatarProps {
  name: string
  logoUrl?: string
  category: Category
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const SIZE_CLASSES = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-14 h-14 text-lg',
}

export function Avatar({ name, logoUrl, category, size = 'md', className = '' }: AvatarProps) {
  const [imgError, setImgError] = useState(false)
  const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
  const colorClass = CATEGORY_COLORS[category] ?? 'bg-gray-500'
  const sizeClass = SIZE_CLASSES[size]

  if (logoUrl && !imgError) {
    return (
      <img
        src={logoUrl}
        alt={name}
        onError={() => setImgError(true)}
        className={`${sizeClass} rounded-xl object-cover ${className}`}
      />
    )
  }

  return (
    <div
      className={`${sizeClass} ${colorClass} rounded-xl flex items-center justify-center font-semibold text-white flex-shrink-0 ${className}`}
    >
      {initials}
    </div>
  )
}
