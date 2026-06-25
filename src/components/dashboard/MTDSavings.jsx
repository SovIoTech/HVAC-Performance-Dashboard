import React, { useMemo } from "react";
import { formatCurrency, formatNumber } from "../../utils/formatters";
import { calculateMTD } from "../../utils/mtdCalculator";
import { TrendingUp, Calendar, DollarSign, Zap } from "lucide-react";

const MTDSavings = () => {
  const data = useMemo(() => calculateMTD(), []);

  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-6 text-white shadow-lg mb-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        {}
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="text-blue-200" size={20} />
            <h2 className="text-xl font-bold">{data.month} Performance</h2>
          </div>
          <p className="text-blue-100 text-sm mb-4">
            Day {data.dayOfMonth} of {data.daysInMonth} •{" "}
            {Math.round(data.progressPercent)}% Complete
          </p>

          {}
          <div className="w-full bg-blue-900/50 h-2 rounded-full overflow-hidden">
            <div
              className="bg-green-400 h-full transition-all duration-1000"
              style={{ width: `${data.progressPercent}%` }}
            ></div>
          </div>
        </div>

        {}
        <div className="flex-1 w-full">
          <div className="grid grid-cols-2 gap-4">
            {}
            <div className="col-span-2 bg-white/10 rounded-lg p-4 border border-white/20 backdrop-blur-sm">
              <div className="flex items-center gap-2 mb-1">
                <DollarSign size={16} className="text-green-300" />
                <span className="text-sm font-medium text-blue-100 uppercase tracking-wide">
                  Grand Total Savings
                </span>
              </div>
              <div className="text-3xl font-bold text-white">
                {formatCurrency(data.metrics.grandTotal)}
              </div>
              <div className="text-xs text-blue-200 mt-1">
                Combines Energy ({formatCurrency(data.metrics.costSaved)}) +
                CapEx Value ({formatCurrency(data.metrics.capExSaved)})
              </div>
            </div>

            {}
            <div className="bg-black/20 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <Zap size={14} className="text-yellow-300" />
                <span className="text-xs font-medium text-blue-200">
                  Energy Saved
                </span>
              </div>
              <div className="text-lg font-bold">
                {formatNumber(data.metrics.energySaved)} kWh
              </div>
            </div>

            {}
            <div className="bg-black/20 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp size={14} className="text-purple-300" />
                <span className="text-xs font-medium text-blue-200">
                  Asset Value
                </span>
              </div>
              <div className="text-lg font-bold">
                {formatCurrency(data.metrics.capExSaved)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MTDSavings;
