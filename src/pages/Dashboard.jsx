import React, { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Thermometer,
  Play,
  Pause,
  RotateCcw,
} from "lucide-react";
import Header from "../components/layout/Header";
import MetricCard from "../components/dashboard/MetricCard";
import SubmetersPanel from "../components/dashboard/SubmetersPanel";
import EnergyChart from "../components/dashboard/EnergyChart";
import TemperatureChart from "../components/dashboard/TemperatureChart";
import HumidityChart from "../components/dashboard/HumidityChart";
import EERChart from "../components/dashboard/EERChart";
import DeferredCapEx from "../components/dashboard/DeferredCapEx";
import TimeRangeSelector from "../components/common/TimeRangeSelector";
import MTDSavings from "../components/dashboard/MTDSavings";
import DataUploader from "../components/common/DataUploader";
import ErrorBoundary from "../components/common/ErrorBoundary";
import LoadingSpinner from "../components/common/LoadingSpinner";

import {
  metricsData,
  submetersData,
  capexData,
  capexTotals,
  generateEnergyData,
  generateTemperatureData,
  generateHumidityData,
  generateEERData,
  BASELINE_CONSTANTS,
} from "../data/mockData";
import { formatCurrency, formatNumber } from "../utils/formatters";
import { verifyCalculation, calculateEER } from "../utils/eerCalculator";
import { adaptLivePayload } from "../utils/liveDataAdaptor";

const Dashboard = () => {

  const [activeTab, setActiveTab] = useState("performance");
  const [isLoading, setIsLoading] = useState(true);

  const [energyData, setEnergyData] = useState([]);
  const [temperatureData, setTemperatureData] = useState([]);
  const [humidityData, setHumidityData] = useState([]);
  const [eerData, setEerData] = useState([]);

  const [isLiveSimulated, setIsLiveSimulated] = useState(false);
  const [csvReplayQueue, setCsvReplayQueue] = useState([]);
  const [replayIndex, setReplayIndex] = useState(0);
  const [isReplayMode, setIsReplayMode] = useState(false);

  useEffect(() => {
    const initTimer = setTimeout(() => {
      setEnergyData(generateEnergyData());
      setTemperatureData(generateTemperatureData());
      setHumidityData(generateHumidityData());
      setEerData(generateEERData());
      verifyCalculation();
      setIsLoading(false);
    }, 1200);
    return () => clearTimeout(initTimer);
  }, []);

  useEffect(() => {
    let interval;

    if (isLiveSimulated && !isLoading) {
      interval = setInterval(() => {
        let cleanData;
        let powerVal;
        let isCsvSource = false;

        if (isReplayMode && csvReplayQueue.length > 0) {

          isCsvSource = true;
          const currentRow = csvReplayQueue[replayIndex];

          if (!currentRow) {
            setReplayIndex(0);
            return;
          }

          cleanData = {
            tReturn: currentRow.tReturn,
            rhReturn: currentRow.rhReturn,
            tSupply: currentRow.tSupply,
            rhSupply: currentRow.rhSupply || 90,
            timestamp: new Date().toISOString(),
          };
          powerVal = currentRow.powerTotal;

          setReplayIndex((prev) => (prev + 1) % csvReplayQueue.length);
        } else {

          const rawMqttMessage = {
            BatV: 3.08 + Math.random() * 0.1,
            TempC_SHT: 24 + (Math.random() - 0.5),
            Hum_SHT: 46 + Math.random() * 2,
            TempC_TMP117: 12 + (Math.random() - 0.5),
            Ext_sensor: "Main_Unit_1",
          };
          cleanData = adaptLivePayload(rawMqttMessage);

          powerVal =
            BASELINE_CONSTANTS.SIMULATED_POWER_READING + (Math.random() - 0.5);
        }

        const calc = calculateEER({
          tReturn: cleanData.tReturn,
          rhReturn: cleanData.rhReturn,
          tSupply: cleanData.tSupply,
          rhSupply: cleanData.rhSupply,
          powerTotal: powerVal,
        });

        const timeStr = new Date().toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        });

        setEerData((prev) =>
          [
            ...prev,
            {
              time: timeStr,
              eer: calc.eer,
              eerAvg: calc.eer,
              tons: calc.tons,
            },
          ].slice(-50)
        );

        setEnergyData((prev) =>
          [
            ...prev,
            {
              time: timeStr,
              actual: powerVal,

              baseline: isCsvSource
                ? powerVal * 1.15
                : BASELINE_CONSTANTS.SIMULATED_POWER_READING + 5,
            },
          ].slice(-20)
        );

        setTemperatureData((prev) =>
          [
            ...prev,
            {
              time: timeStr,
              actual: cleanData.tReturn,
              baseline: 75,
            },
          ].slice(-20)
        );

        setHumidityData((prev) =>
          [
            ...prev,
            {
              time: timeStr,
              actual: cleanData.rhReturn,
              baseline: 50,
            },
          ].slice(-20)
        );
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [isLiveSimulated, isLoading, isReplayMode, replayIndex, csvReplayQueue]);

  const handleCsvUpload = (uploadedRows) => {
    setCsvReplayQueue(uploadedRows);
    setReplayIndex(0);
    setIsReplayMode(true);
    setIsLiveSimulated(true);

    setEerData([]);
    setEnergyData([]);
    setTemperatureData([]);
    setHumidityData([]);

    alert(`Loaded ${uploadedRows.length} rows! Starting Live Replay...`);
  };

  const toggleSimulation = () => {
    setIsLiveSimulated(!isLiveSimulated);
  };

  const handleReset = () => {
    setIsReplayMode(false);
    setCsvReplayQueue([]);
    setReplayIndex(0);
    setIsLiveSimulated(false);

    setEerData(generateEERData());
    setEnergyData(generateEnergyData());
    setTemperatureData(generateTemperatureData());
    setHumidityData(generateHumidityData());
  };

  if (isLoading) return <LoadingSpinner />;

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gray-50 pb-12">
        <Header />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {}
          <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                HVAC Performance Monitoring
              </h1>
              <div className="flex items-center gap-2 mt-1">
                {isLiveSimulated && (
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                  </span>
                )}
                <p className="text-sm text-gray-500">
                  {isReplayMode
                    ? `Replaying CSV Data (Row ${replayIndex + 1} / ${
                        csvReplayQueue.length
                      })`
                    : isLiveSimulated
                    ? "Simulating Random MQTT Stream"
                    : "System Paused"}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 items-center">
              {}
              <button
                onClick={toggleSimulation}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors border flex items-center gap-2 ${
                  isLiveSimulated
                    ? "bg-amber-100 text-amber-800 border-amber-200"
                    : "bg-green-100 text-green-700 border-green-200"
                }`}
              >
                {isLiveSimulated ? <Pause size={16} /> : <Play size={16} />}
                {isLiveSimulated ? "Pause Stream" : "Start Stream"}
              </button>

              {}
              <DataUploader onDataLoaded={handleCsvUpload} />

              {}
              {isReplayMode && (
                <button
                  onClick={handleReset}
                  className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg border border-gray-200"
                  title="Reset to Default Mode"
                >
                  <RotateCcw size={18} />
                </button>
              )}

              <div className="hidden sm:block">
                <TimeRangeSelector />
              </div>
            </div>
          </div>

          <MTDSavings />

          {}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <MetricCard
              title="Total Cost Savings"
              value={formatCurrency(metricsData.totalCostSavings)}
              change={`+${metricsData.costChangePercent}%`}
              subtitle="vs. Baseline"
              type="cost"
            />
            <MetricCard
              title="Energy Saved"
              value={formatNumber(metricsData.energySaved)}
              unit="kWh"
              subtitle="Reduction in grid demand"
              type="energy"
            />
            <MetricCard
              title="Carbon Offset"
              value={metricsData.carbonOffset}
              unit={`Tons CO₂`}
              subtitle={`Equivalent to ${metricsData.carbonTrees} trees`}
              type="carbon"
            />
            <MetricCard
              title="Efficiency Boost"
              value={`${metricsData.efficiencyBoost}%`}
              unit="Boost"
              subtitle={
                metricsData.isAboveAverage ? "↑ Above seasonal average" : ""
              }
              type="efficiency"
            />
          </div>

          {}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {}
            <div className="col-span-1 lg:col-span-3 lg:sticky lg:top-4">
              <SubmetersPanel submeters={submetersData} />
            </div>

            {}
            <div className="col-span-1 lg:col-span-9 space-y-6">
              {}
              <div className="flex items-center gap-4 border-b border-gray-200 mb-4">
                <button
                  onClick={() => setActiveTab("performance")}
                  className={`pb-3 px-1 flex items-center gap-2 text-sm font-medium transition-colors border-b-2 ${
                    activeTab === "performance"
                      ? "border-blue-600 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <LayoutDashboard size={18} />
                  Performance Overview
                </button>
                <button
                  onClick={() => setActiveTab("diagnostics")}
                  className={`pb-3 px-1 flex items-center gap-2 text-sm font-medium transition-colors border-b-2 ${
                    activeTab === "diagnostics"
                      ? "border-blue-600 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <Thermometer size={18} />
                  Diagnostics & Env
                </button>
              </div>

              {}
              {activeTab === "performance" && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <EERChart
                    data={eerData}
                    currentEER={eerData[eerData.length - 1]?.eer}
                    comparisonMode={false}
                  />
                  <div className="grid grid-cols-1">
                    <DeferredCapEx data={capexData} totals={capexTotals} />
                  </div>
                </div>
              )}

              {}
              {activeTab === "diagnostics" && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <EnergyChart data={energyData} />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <TemperatureChart data={temperatureData} />
                    <HumidityChart data={humidityData} />
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </ErrorBoundary>
  );
};

export default Dashboard;
