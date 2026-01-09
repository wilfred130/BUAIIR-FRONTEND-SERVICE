import { LucideIcon } from "lucide-react";

interface PageProps {
  label: string;
  stat: string;
  icon: LucideIcon;
}

export default function HighlightIcon(item: PageProps) {
  return (
    <div className="text-center">
      <item.icon className="w-8 h-8 mx-auto mb-2 opacity-80" />
      <div className="font-display text-3xl lg:text-4xl font-bold">
        {item.stat}
      </div>
      <div className="text-sm opacity-80">{item.label}</div>
    </div>
  );
}
