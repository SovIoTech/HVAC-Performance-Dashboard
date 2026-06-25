import React from "react";
import { Radio } from "lucide-react";

const SubmetersPanel = ({ submeters }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Radio size={20} className="text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-900">
            Live Submeter Status
          </h3>
        </div>
        <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full uppercase">
          Live
        </span>
      </div>

      <div className="space-y-4">
        {submeters.map((submeter) => (
          <div
            key={submeter.id}
            className={`p-4 rounded-lg border-2 transition-all ${
              submeter.status === "live"
                ? "border-green-200 bg-green-50/30"
                : "border-gray-200 bg-gray-50"
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div
                  className={`w-2 h-2 rounded-full ${
                    submeter.status === "live" ? "bg-green-500" : "bg-gray-400"
                  }`}
                />
                <span className="font-medium text-gray-900">
                  {submeter.name}
                </span>
              </div>
              <span className="text-xs text-gray-500">
                {submeter.lastUpdate}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <div className="text-xs text-gray-500 uppercase mb-1">
                  Supply
                </div>
                <div className="text-sm font-semibold text-gray-900">
                  {submeter.supply}
                </div>
              </div>
              <div>
                <div className="text-xs text-gray-500 uppercase mb-1">Temp</div>
                <div className="text-sm font-semibold text-gray-900">
                  {submeter.temp}
                </div>
              </div>
              <div>
                <div className="text-xs text-gray-500 uppercase mb-1">
                  Humidity
                </div>
                <div className="text-sm font-semibold text-gray-900">
                  {submeter.humidity}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-6 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-lg transition-colors border border-blue-200">
        VIEW ALL SUBMETERS
      </button>
    </div>
  );
};

export default SubmetersPanel;
