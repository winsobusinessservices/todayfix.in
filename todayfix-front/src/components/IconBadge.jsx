import {
  Boxes,
  Hammer,
  Home,
  Megaphone,
  Paintbrush,
  Plane,
  ShieldCheck,
  Sparkles,
  Sun,
  Truck,
  Zap,
} from 'lucide-react'

const iconMap = {
  boxes: Boxes,
  hammer: Hammer,
  home: Home,
  megaphone: Megaphone,
  paintbrush: Paintbrush,
  plane: Plane,
  shield: ShieldCheck,
  sparkles: Sparkles,
  sun: Sun,
  truck: Truck,
  zap: Zap,
}

function IconBadge({ icon, className = '' }) {
  const Icon = iconMap[icon] || Sparkles

  return (
    <span
      className={`inline-flex h-12 w-12 items-center justify-center rounded-lg bg-accent text-primary ${className}`}
    >
      <Icon size={24} strokeWidth={2.2} />
    </span>
  )
}

export default IconBadge
