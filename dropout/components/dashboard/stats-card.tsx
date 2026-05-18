import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color: string;
  description?: string;
}

export default function StatsCard({
  title,
  value,
  icon: Icon,
  color,
  description,
}: StatsCardProps) {
  return (
    <Card className={`border-0 text-white shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden ${color}`}>
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />

      {/* Animated circles */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full -ml-12 -mb-12" />

      <CardContent className="pt-6 relative z-10">
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <p className="text-sm font-medium opacity-90">{title}</p>
            <p className="text-4xl font-bold mt-3">{value}</p>
            {description && (
              <p className="text-xs opacity-75 mt-2">{description}</p>
            )}
          </div>
          <Icon className="w-12 h-12 opacity-20 flex-shrink-0" />
        </div>
      </CardContent>
    </Card>
  );
}
