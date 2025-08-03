"use client";

import { useEffect, useState } from "react";
import Header from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { DashboardData } from "@/types";
import { RevenueLineChart } from "@/components/charts/line-chart";
import { ConversionBarChart } from "@/components/charts/bar-chart";
import { DemographicsPieChart } from "@/components/charts/pie-chart";

// Mock fetching function
const fetchDashboardData = async (): Promise<DashboardData> => {
  const res = await fetch('/api/data');
  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }
  return res.json();
};

export default function AnalyticsPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getData = async () => {
      setLoading(true);
      const result = await fetchDashboardData();
      setData(result);
      setLoading(false);
    };
    getData();
  }, []);
  
  const ChartCard = ({ title, children, isLoading }: { title: string, children: React.ReactNode, isLoading: boolean }) => (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? <Skeleton className="h-[350px] w-full" /> : children}
      </CardContent>
    </Card>
  );

  return (
    <>
      <Header title="Analytics" />
      <div className="grid gap-8 mt-4">
        <ChartCard title="Monthly Revenue" isLoading={loading}>
          {data && <RevenueLineChart data={data.monthlyRevenue} />}
        </ChartCard>
        
        <div className="grid md:grid-cols-2 gap-8">
            <ChartCard title="Conversion Sources" isLoading={loading}>
                {data && <ConversionBarChart data={data.conversionSources} />}
            </ChartCard>
            <ChartCard title="User Demographics" isLoading={loading}>
                {data && <DemographicsPieChart data={data.userDemographics} />}
            </ChartCard>
        </div>
      </div>
    </>
  );
}