import React from "react";
import { TrendingUp, Zap, Leaf, TrendingDown } from "lucide-react";

const MetricCard = ({
  title,
  value,
  unit,
  subtitle,
  change,
  type,
  icon: CustomIcon,
}) => {
  const icons = {
    cost: TrendingDown,
    energy: Zap,
    carbon: Leaf,
    efficiency: TrendingUp,
  };

  const iconColors = {
    cost: "text-blue-600 bg-blue-50",
    energy: "text-yellow-600 bg-yellow-50",
    carbon: "text-green-600 bg-green-50",
    efficiency: "text-purple-600 bg-purple-50",
  };

  const Icon = CustomIcon || icons[type];

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">
          {title}
        </span>
        <div className={`p-2 rounded-lg ${iconColors[type]}`}>
          <Icon size={20} />
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold text-gray-900">{value}</span>
          {unit && <span className="text-lg text-gray-500">{unit}</span>}
        </div>

        {change && (
          <div className="flex items-center gap-1 text-sm">
            <TrendingUp size={16} className="text-green-600" />
            <span className="text-green-600 font-medium">{change}</span>
            <span className="text-gray-500">vs. Baseline</span>
          </div>
        )}

        {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
      </div>
    </div>
  );
};

export default MetricCard;
