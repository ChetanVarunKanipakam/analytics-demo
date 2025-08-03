import { DashboardData } from "@/types";

// A utility function to generate more realistic mock data
const generateRandomNumber = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

export const getMockData = (): DashboardData => ({
  keyMetrics: {
    revenue: generateRandomNumber(45000, 65000),
    users: generateRandomNumber(75000, 95000),
    conversions: generateRandomNumber(3000, 5000),
    growth: parseFloat((Math.random() * (15 - 5) + 5).toFixed(1)),
  },
  monthlyRevenue: [
    { month: "Jan", revenue: generateRandomNumber(15000, 20000) },
    { month: "Feb", revenue: generateRandomNumber(18000, 22000) },
    { month: "Mar", revenue: generateRandomNumber(20000, 25000) },
    { month: "Apr", revenue: generateRandomNumber(23000, 28000) },
    { month: "May", revenue: generateRandomNumber(25000, 30000) },
    { month: "Jun", revenue: generateRandomNumber(28000, 35000) },
  ],
  userDemographics: [
    { name: "18-24", value: generateRandomNumber(25, 35) },
    { name: "25-34", value: generateRandomNumber(35, 45) },
    { name: "35-44", value: generateRandomNumber(15, 25) },
    { name: "45+", value: generateRandomNumber(5, 10) },
  ],
  conversionSources: [
    { source: "Organic", conversions: generateRandomNumber(1200, 1500), fill: "var(--color-organic)" },
    { source: "Social", conversions: generateRandomNumber(800, 1100), fill: "var(--color-social)" },
    { source: "Referral", conversions: generateRandomNumber(500, 700), fill: "var(--color-referral)" },
    { source: "Direct", conversions: generateRandomNumber(600, 800), fill: "var(--color-direct)" },
  ],
  campaignPerformance: Array.from({ length: 25 }, (_, i) => {
    const statusOptions: ('Active' | 'Paused' | 'Completed')[] = ['Active', 'Paused', 'Completed'];
    const clicks = generateRandomNumber(500, 5000);
    const impressions = generateRandomNumber(50000, 150000);
    return {
      id: `CAM-${1001 + i}`,
      campaignName: `Campaign ${String.fromCharCode(65 + i)}`,
      status: statusOptions[generateRandomNumber(0, 2)],
      startDate: `2024-0${generateRandomNumber(1, 6)}-${generateRandomNumber(1, 28)}`,
      endDate: `2024-0${generateRandomNumber(7, 12)}-${generateRandomNumber(1, 28)}`,
      clicks,
      impressions,
      ctr: parseFloat(((clicks / impressions) * 100).toFixed(2)),
      cost: generateRandomNumber(1000, 10000),
    };
  }),
});