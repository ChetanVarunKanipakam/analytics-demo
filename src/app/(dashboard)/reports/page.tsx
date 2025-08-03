"use client";

import { useEffect, useState } from "react";
import Header from "@/components/layout/header";
import { Skeleton } from "@/components/ui/skeleton";
import { CampaignPerformance } from "@/types";
import { columns } from "./columns";
import { DataTable } from "@/components/common/data-table";

// Mock fetching function
const fetchCampaignData = async (): Promise<CampaignPerformance[]> => {
  const res = await fetch('/api/data');
  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }
  const data = await res.json();
  return data.campaignPerformance;
};

export default function ReportsPage() {
  const [data, setData] = useState<CampaignPerformance[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getData = async () => {
      setLoading(true);
      const result = await fetchCampaignData();
      setData(result);
      setLoading(false);
    };
    getData();
  }, []);

  return (
    <>
      <Header title="Campaign Reports" />
      <div className="container mx-auto py-10">
        {loading ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
                <Skeleton className="h-10 w-[250px]" />
                <Skeleton className="h-10 w-[100px]" />
            </div>
            <Skeleton className="h-[50px] w-full" />
            <Skeleton className="h-[400px] w-full" />
          </div>
        ) : (
          <DataTable columns={columns} data={data} />
        )}
      </div>
    </>
  );
}