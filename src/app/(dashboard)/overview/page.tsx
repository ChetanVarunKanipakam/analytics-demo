"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Users, TrendingUp, BarChart } from "lucide-react";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { DashboardData } from "@/types";
import { Skeleton } from "@/components/ui/skeleton";
import Header from "@/components/layout/header";
import { motion, AnimatePresence } from "framer-motion";

// Mock fetching function
const fetchDashboardData = async (): Promise<DashboardData> => {
  const res = await fetch('/api/data');
  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }
  return res.json();
};

export default function OverviewPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
        const getData = async () => {
        setIsRefreshing(true); // Start animation
        const result = await fetchDashboardData();
        setData(result);
        setLoading(false);
        setTimeout(() => setIsRefreshing(false), 500); // End animation after data is set
        };
        getData();
        
        const interval = setInterval(getData, 15000);

        return () => clearInterval(interval);
  }, []);
  useEffect(() => {
    const getData = async () => {
      setLoading(true);
      const result = await fetchDashboardData();
      setData(result);
      setLoading(false);
    };
    getData();
    
    // Simulate real-time updates
    const interval = setInterval(() => {
        getData();
    }, 15000); // refresh every 15 seconds

    return () => clearInterval(interval);
  }, []);

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };
  const MetricCard = ({ icon: Icon, title, value, isLoading, growth }:  { icon: any, title: string, value: string, isLoading: boolean, growth?: number }) => (
    <motion.div
        whileHover={{ scale: 1.05, y: -5 }}
        className="h-full"
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
        <Card className="h-full transition-shadow duration-300 hover:shadow-2xl hover:shadow-primary/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{title}</CardTitle>
                  <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                  {isLoading ? (
            <>
              <Skeleton className="h-8 w-3/4 mb-2" />
              <Skeleton className="h-4 w-1/2" />
            </>
          ) : (
            <>
              <div className="text-2xl font-bold">{value}</div>
              {growth && (
                  <p className={`text-xs ${growth > 0 ? "text-green-500" : "text-red-500"}`}>
                      {growth > 0 ? '+' : ''}{growth}% from last month
                  </p>
              )}
            </>
          )}
              </CardContent>
          </Card>
      </motion.div>
  );

  return (
     <>
            <Header title="Overview" />
            <div
                className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mt-4"
            >
                <MetricCard title="Total Revenue"
                value={data ? formatCurrency(data.keyMetrics.revenue) : ""}
                icon={DollarSign}
                isLoading={loading} />
                <MetricCard title="Active Users"
                value={data ? formatNumber(data.keyMetrics.users) : ""}
                icon={Users}
                isLoading={loading} />
                <MetricCard title="Conversions"
                value={data ? formatNumber(data.keyMetrics.conversions) : ""}
                icon={BarChart}
                isLoading={loading} />
                <motion.div variants={cardVariants}>
            <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Growth</CardTitle>
                <div className="relative">
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    <AnimatePresence>
                    {isRefreshing && (
                        <motion.span 
                            className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-sky-500"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0 }}
                            aria-hidden="true"
                        />
                    )}
                    </AnimatePresence>
                </div>
            </CardHeader>
            <CardContent>
                {loading ? (
          <>
            <Skeleton className="h-8 w-3/4 mb-2" />
            <Skeleton className="h-4 w-1/2" />
          </>
        ) : (
          <>
            <div className="text-2xl font-bold">{`${data ? data.keyMetrics.growth : ""}%`}</div>
            {data?.keyMetrics.growth && (
                <p className={`text-xs ${data?.keyMetrics.growth > 0 ? "text-green-500" : "text-red-500"}`}>
                    {data?.keyMetrics.growth > 0 ? '+' : ''}{data?.keyMetrics.growth}% from last month
                </p>
            )}
          </>
        )}
            </CardContent>
            </Card>
        </motion.div>
            </div>
            
    </>
    
        
  );
}