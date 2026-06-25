import { calculateDailyCapExSavings } from "./capexCalculator";
import { BASELINE_CONSTANTS } from "../data/mockData";

export const getCurrentMonth = () => {
  const now = new Date();
  return now.toLocaleString("default", { month: "long" });
};

export const calculateMTD = () => {
  const now = new Date();
  const dayOfMonth = now.getDate();
  const daysInMonth = new Date(
    now.getFullYear(),
    now.getMonth() + 1,
    0
  ).getDate();

  const progressPercent = (dayOfMonth / daysInMonth) * 100;

  const energySaved = dayOfMonth * BASELINE_CONSTANTS.DAILY_ENERGY_SAVINGS_KWH;
  const costSaved = dayOfMonth * BASELINE_CONSTANTS.DAILY_COST_SAVINGS_USD;

  const dailyCapEx = calculateDailyCapExSavings(1);
  const capExSaved = dayOfMonth * dailyCapEx;

  const grandTotal = costSaved + capExSaved;

  return {
    month: getCurrentMonth(),
    dayOfMonth,
    daysInMonth,
    progressPercent,
    metrics: {
      energySaved,
      costSaved,
      capExSaved,
      grandTotal,
    },
    projected: {
      cost: daysInMonth * BASELINE_CONSTANTS.DAILY_COST_SAVINGS_USD,
      grandTotal:
        daysInMonth * BASELINE_CONSTANTS.DAILY_COST_SAVINGS_USD +
        daysInMonth * dailyCapEx,
    },
  };
};
