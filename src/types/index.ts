export interface MonthlyRevenue {
  month: string;
  revenue: number;
}

export interface UserDemographics {
  name: string;
  value: number;
}

export interface ConversionSource {
  source: string;
  conversions: number;
  fill: string;
}

export interface CampaignPerformance {
  id: string;
  campaignName: string;
  status: 'Active' | 'Paused' | 'Completed';
  startDate: string;
  endDate: string;
  clicks: number;
  impressions: number;
  ctr: number; // Click-Through Rate
  cost: number;
}

export interface DashboardData {
  keyMetrics: {
    revenue: number;
    users: number;
    conversions: number;
    growth: number;
  };
  monthlyRevenue: MonthlyRevenue[];
  userDemographics: UserDemographics[];
  conversionSources: ConversionSource[];
  campaignPerformance: CampaignPerformance[];
}