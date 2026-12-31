import {
  Scissors,
  Truck,
  AudioWaveform,
  ClipboardList,
  FlaskConical,
  PackageCheck,
  type LucideProps,
} from "lucide-react";
import type { Service } from "@/lib/company";

const ICONS = {
  Scissors,
  Truck,
  AudioWaveform,
  ClipboardList,
  FlaskConical,
  PackageCheck,
} as const;

export function ServiceIcon({
  name,
  ...props
}: { name: Service["iconName"] } & LucideProps) {
  const Icon = ICONS[name];
  return <Icon {...props} />;
}
