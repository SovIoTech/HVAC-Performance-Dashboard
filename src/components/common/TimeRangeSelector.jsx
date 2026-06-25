import React, { useState, useEffect } from "react";
import Button from "./Button";
import { Calendar, AlertCircle, CheckCircle2 } from "lucide-react";

const TimeRangeSelector = ({ onRangeChange }) => {
  const [activeRange, setActiveRange] = useState("24h");
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        setNotification(null);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const handleRangeSelect = (range) => {
    setActiveRange(range);

    if (range === "custom") {

      setNotification({
        type: "warning",
        message:
          "Historical Database not configured. Custom queries unavailable.",
      });
    } else {

      if (onRangeChange) onRangeChange(range);

      if (range !== "24h") {
        setNotification({
          type: "info",
          message: `Switched to ${range} view (Simulated)`,
        });
      }
    }
  };

  return (
    <div className="relative">
      {}
      <div className="flex items-center gap-2">
        <Button
          active={activeRange === "24h"}
          onClick={() => handleRangeSelect("24h")}
        >
          24h
        </Button>
        <Button
          active={activeRange === "7d"}
          onClick={() => handleRangeSelect("7d")}
        >
          7d
        </Button>
        <Button
          active={activeRange === "30d"}
          onClick={() => handleRangeSelect("30d")}
        >
          30d
        </Button>
        <Button
          variant="icon"
          active={activeRange === "custom"}
          onClick={() => handleRangeSelect("custom")}
          className={
            activeRange === "custom"
              ? "bg-blue-50 border-blue-200 text-blue-700"
              : ""
          }
        >
          <Calendar
            size={20}
            className={
              activeRange === "custom" ? "text-blue-600" : "text-gray-600"
            }
          />
          <span className="ml-2 text-sm">Custom</span>
        </Button>
      </div>

      {}
      {notification && (
        <div
          className={`
          absolute top-full mt-3 right-0 z-50
          flex items-center gap-2 px-4 py-3 rounded-lg shadow-lg border text-sm whitespace-nowrap
          animate-in slide-in-from-top-2 fade-in duration-200
          ${
            notification.type === "warning"
              ? "bg-amber-50 border-amber-200 text-amber-800"
              : "bg-gray-800 border-gray-700 text-white"
          }
        `}
        >
          {notification.type === "warning" ? (
            <AlertCircle size={16} className="text-amber-600" />
          ) : (
            <CheckCircle2 size={16} className="text-green-400" />
          )}
          <span>{notification.message}</span>
        </div>
      )}
    </div>
  );
};

export default TimeRangeSelector;
