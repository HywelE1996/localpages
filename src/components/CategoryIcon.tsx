import {
  Calculator,
  Receipt,
  Monitor,
  Hammer,
  Ruler,
  Scale,
  Baby,
  GraduationCap,
  WashingMachine,
  Zap,
  Wrench,
  Axe,
  Heart,
  type LucideProps,
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<LucideProps>> = {
  Calculator,
  Receipt,
  Monitor,
  Hammer,
  Ruler,
  Scale,
  Baby,
  GraduationCap,
  WashingMachine,
  Zap,
  Wrench,
  Axe,
  Heart,
};

interface CategoryIconProps extends LucideProps {
  name: string;
}

export default function CategoryIcon({ name, ...props }: CategoryIconProps) {
  const Icon = iconMap[name] || Calculator;
  return <Icon {...props} />;
}
