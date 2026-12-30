import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement> & { size?: number }

const base = (size = 18): SVGProps<SVGSVGElement> => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
})

export function IconArrowRight({ size = 16, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  )
}

export function IconArrowUpRight({ size = 16, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  )
}

export function IconArrowDown({ size = 16, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M12 5v14" />
      <path d="m6 13 6 6 6-6" />
    </svg>
  )
}

export function IconCheck({ size = 16, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M5 12.5 9.5 17 19 7.5" />
    </svg>
  )
}

export function IconCircleCheck({ size = 17, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="m8.5 12.2 2.4 2.4 4.8-5" />
    </svg>
  )
}

export function IconChevronDown({ size = 16, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

export function IconMenu({ size = 22, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  )
}

export function IconClose({ size = 22, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </svg>
  )
}

export function IconMapPin({ size = 18, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.3" />
    </svg>
  )
}

export function IconRecycle({ size = 19, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="m7 19-2.5-4.3 2.5-4.3" />
      <path d="M4.5 14.7H11" />
      <path d="m14.5 5 2.5 4.3-2.5 4.3" />
      <path d="M17 9.3h-6.5" />
      <path d="m10 4.5 2 3.5 2-3.5" />
      <path d="M12 19.5h7" />
    </svg>
  )
}

export function IconShield({ size = 19, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M12 3 5 6v5.5c0 4.6 3 8.2 7 9.5 4-1.3 7-4.9 7-9.5V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

export function IconVoucher({ size = 19, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <path d="M9 6v12" />
      <path d="M13 10h4" />
      <path d="M13 14h2.5" />
    </svg>
  )
}

export function IconLeaf({ size = 18, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M19 5c-6.5 0-12 3.2-13.5 10.5C5 18 7 19 9.5 19 16 19 19.5 13 19 5Z" />
      <path d="M5.5 18.5 13 11" />
    </svg>
  )
}

export function IconMachine({ size = 22, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M8 7h8" />
      <rect x="8.5" y="10.5" width="7" height="4" rx="1" />
      <path d="M8 18h8" />
    </svg>
  )
}
