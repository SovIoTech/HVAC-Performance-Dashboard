export const metricsData = {
  totalCostSavings: 4520,
  costChangePercent: 12,
  energySaved: 12450,
  carbonOffset: 8.5,
  carbonTrees: 420,
  efficiencyBoost: 18,
  isAboveAverage: true,
};

export const submetersData = [
  {
    id: 1,
    name: "AHU-1 Sensor",
    status: "live",
    supply: "3.08V",
    temp: "20.3°C",
    humidity: "46.2%",
    lastUpdate: "2m ago",
  },
  {
    id: 2,
    name: "AHU-3 Sensor",
    status: "live",
    supply: "3.12V",
    temp: "21.1°C",
    humidity: "48.5%",
    lastUpdate: "5m ago",
  },
  {
    id: 3,
    name: "Main Chiller",
    status: "live",
    supply: "3.05V",
    temp: "18.9°C",
    humidity: "42.1%",
    lastUpdate: "1m ago",
  },
  {
    id: 4,
    name: "Walk-In Freezer",
    status: "standby",
    supply: "3.15V",
    temp: "-18.2°C",
    humidity: "32.0%",
    lastUpdate: "15m ago",
  },
];

export const generateEnergyData = () => {
  const data = [];
  const now = new Date();

  for (let i = 0; i < 24; i++) {
    const time = new Date(now.getTime() - (23 - i) * 60 * 60 * 1000);
    const hour = time.getHours();

    const baselineBase = 65 + Math.sin(hour / 4) * 10;
    const actualBase = 55 + Math.sin(hour / 4) * 8;

    data.push({
      time: time.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      baseline: baselineBase + Math.random() * 5,
      actual: actualBase + Math.random() * 5,
    });
  }

  return data;
};

export const generateTemperatureData = () => {
  const data = [];

  for (let i = 0; i < 24; i++) {
    const hour = i;
    const baseline = 22 + Math.sin(hour / 3) * 2;
    const actual = 21 + Math.sin(hour / 3) * 1.5;

    data.push({
      time: `${hour.toString().padStart(2, "0")}:00`,
      baseline: baseline + (Math.random() - 0.5),
      actual: actual + (Math.random() - 0.5),
    });
  }

  return data;
};

export const generateHumidityData = () => {
  const data = [];

  for (let i = 0; i < 24; i++) {
    const hour = i;
    const baseline = 48 + Math.sin(hour / 4) * 5;
    const actual = 46 + Math.sin(hour / 4) * 4;

    data.push({
      time: `${hour.toString().padStart(2, "0")}:00`,
      baseline: baseline + (Math.random() - 0.5) * 2,
      actual: actual + (Math.random() - 0.5) * 2,
    });
  }

  return data;
};

export const generateEERData = () => {
  const data = [];
  const now = new Date();

  const windowSize = 12;
  let windowValues = [];

  for (let i = 0; i < 24 * 12; i++) {

    const time = new Date(now.getTime() - (24 * 60 - i * 5) * 60 * 1000);
    const hour = time.getHours();

    const baseEER = 10 - Math.sin(((hour - 4) / 24) * Math.PI * 2) * 2;

    const noise = (Math.random() - 0.5) * 2;
    const currentEER = Math.max(5, baseEER + noise);

    windowValues.push(currentEER);
    if (windowValues.length > windowSize) {
      windowValues.shift();
    }
    const avgEER =
      windowValues.reduce((a, b) => a + b, 0) / windowValues.length;

    data.push({
      time: time.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      eer: Number(currentEER.toFixed(2)),
      eerAvg: Number(avgEER.toFixed(2)),
      tons: Number((20 + Math.random() * 5).toFixed(2)),
    });
  }

  return data;
};

export const capexData = [
  { year: 1, deferred: 45838, pv: 42442 },
  { year: 2, deferred: 44463, pv: 38119 },
  { year: 3, deferred: 43129, pv: 34237 },
  { year: 4, deferred: 41835, pv: 30750 },
  { year: 5, deferred: 40580, pv: 27618 },
  { year: 6, deferred: 39362, pv: 24805 },
  { year: 7, deferred: 38181, pv: 22279 },
  { year: 8, deferred: 37036, pv: 20009 },
  { year: 9, deferred: 35925, pv: 17971 },
  { year: 10, deferred: 34847, pv: 16141 },
  { year: 11, deferred: 33802, pv: 14497 },
  { year: 12, deferred: 32788, pv: 13020 },
];

export const capexTotals = {
  deferred: 467785,
  pv: 301889,
};

export const BASELINE_CONSTANTS = {
  DAILY_ENERGY_SAVINGS_KWH: 415,
  DAILY_COST_SAVINGS_USD: 150,
  SIMULATED_POWER_READING: 25.5,
};
