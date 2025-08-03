import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  bgColor: string;
  textColor?: string;
}

export default function StatsCard({ title, value, icon: Icon, bgColor, textColor = "text-gray-900" }: StatsCardProps) {
  return (
    <Card className="bg-white border border-gray-100">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm">{title}</p>
            <p className={`text-2xl font-bold ${textColor}`}>{value}</p>
          </div>
          <div className={`w-12 h-12 ${bgColor} bg-opacity-10 rounded-lg flex items-center justify-center`}>
            <Icon className={`${bgColor.replace('bg-', 'text-')} text-xl`} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
