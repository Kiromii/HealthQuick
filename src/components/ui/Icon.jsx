import {
  Brain,
  Activity,
  HeartPulse,
  Stethoscope,
  Bandage,
  Thermometer,
  Dumbbell,
  Search,
  PersonStanding,
  Bed,
  Droplet,
  UtensilsCrossed,
  ClipboardList,
  Pill,
  PenLine,
  Phone,
  Ban,
  Monitor,
  Cross,
  AlertTriangle,
  ShieldCheck,
  CheckCircle,
  CircleAlert,
  XCircle,
  Siren,
  Flame,
  Skull,
  Zap,
  Eye,
  Baby,
  UserRound,
  Shield,
  Heart,
  TrendingUp,
  BookOpen,
  Lightbulb,
  Ambulance,
  Car,
  Truck,
  Footprints,
  Moon,
  HandHeart,
} from 'lucide-react';

// Centralized icon map: string key → Lucide component
const iconMap = {
  // Symptom categories
  brain: Brain,
  activity: Activity,
  'heart-pulse': HeartPulse,
  stethoscope: Stethoscope,
  bandage: Bandage,
  thermometer: Thermometer,
  dumbbell: Dumbbell,

  // Condition icons
  'thermometer-sun': Thermometer,
  lungs: HeartPulse,
  stomach: Activity,
  'heart-crack': HeartPulse,
  skin: Bandage,
  sleep: Moon,
  leaf: ShieldCheck,

  // Action icons
  bed: Bed,
  droplet: Droplet,
  utensils: UtensilsCrossed,
  clipboard: ClipboardList,
  pill: Pill,
  'pen-line': PenLine,
  phone: Phone,
  ban: Ban,
  monitor: Monitor,
  cross: Cross,
  'alert-triangle': AlertTriangle,

  // Urgency
  'check-circle': CheckCircle,
  'circle-alert': CircleAlert,
  'x-circle': XCircle,

  // Education articles
  siren: Siren,
  'book-open': BookOpen,
  lightbulb: Lightbulb,
  baby: Baby,
  'user-round': UserRound,

  // Emergency
  ambulance: Ambulance,
  car: Car,
  truck: Truck,
  flame: Flame,
  skull: Skull,
  zap: Zap,
  eye: Eye,
  shield: Shield,
  'shield-check': ShieldCheck,
  heart: Heart,
  'trending-up': TrendingUp,
  'hand-heart': HandHeart,
  search: Search,
  'person-standing': PersonStanding,
  footprints: Footprints,
};

/**
 * Renders a Lucide icon by string key.
 * Falls back to a gradient circle dot if key is not found.
 */
export default function Icon({ name, size = 18, className = '', ...props }) {
  const LucideIcon = iconMap[name];

  if (!LucideIcon) {
    // Fallback: small gradient dot
    return <span className={`inline-block rounded-full bg-gradient-primary ${className}`} style={{ width: size * 0.6, height: size * 0.6 }} {...props} />;
  }

  return <LucideIcon size={size} className={className} {...props} />;
}

// Named export for getting icon component directly
export { iconMap };
