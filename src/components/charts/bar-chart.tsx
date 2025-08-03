"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { motion } from 'framer-motion';
import { ConversionSource } from '@/types';

interface ConversionBarChartProps {
  data: ConversionSource[];
}

// Add CSS variables for colors in globals.css for this to work seamlessly
// :root { --color-organic: #22c55e; --color-social: #3b82f6; ... }
// .dark { --color-organic: #4ade80; --color-social: #60a5fa; ... }

export function ConversionBarChart({ data }: ConversionBarChartProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.5 }}
      className="h-[350px] w-full"
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
          <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
          <YAxis dataKey="source" type="category" stroke="hsl(var(--muted-foreground))" width={80} />
          <Tooltip
            cursor={{ fill: 'hsla(var(--accent))' }}
            contentStyle={{
              background: 'hsl(var(--background))',
              border: '1px solid hsl(var(--border))',
              borderRadius: 'var(--radius)',
            }}
          />
          <Bar dataKey="conversions" radius={[0, 4, 4, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}