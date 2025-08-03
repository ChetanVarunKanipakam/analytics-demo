"use client"

import { ColumnDef } from "@tanstack/react-table"
import { CampaignPerformance } from "@/types"
import { Checkbox } from "@/components/ui/checkbox"
import { DataTableColumnHeader } from "@/components/common/data-table-column-header"
import { Badge } from "@/components/ui/badge"
import { formatCurrency, formatNumber } from "@/lib/utils"
import { DateRange } from "react-day-picker"

export const columns: ColumnDef<CampaignPerformance>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "campaignName",
    header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Campaign" />
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
        const status = row.getValue("status") as string
        const variant = {
            Active: "default",
            Paused: "secondary",
            Completed: "outline",
        }[status] ?? "default"

        return <Badge variant={variant as any}>{status}</Badge>
    }
  },
  {
    accessorKey: "startDate",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Start Date" />
    ),
    // FIX: Make the filter function more robust
    filterFn: (row, columnId, filterValue) => {
      if (!filterValue) return true; // Don't filter if no date is selected

      const date = new Date(row.getValue(columnId));
      const { from, to } = filterValue as DateRange;

      // Ensure 'from' and 'to' are valid dates before comparing
      const fromDate = from ? new Date(from.setHours(0, 0, 0, 0)) : null;
      const toDate = to ? new Date(to.setHours(23, 59, 59, 999)) : null;

      if (fromDate && !toDate) {
        return date >= fromDate;
      } else if (fromDate && toDate) {
        return date >= fromDate && date <= toDate;
      }
      return true; // Don't filter if date is incomplete
    }
  },
  {
    accessorKey: "clicks",
    header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Clicks" />
    ),
    cell: ({ row }) => formatNumber(row.getValue("clicks"))
  },
  {
    accessorKey: "cost",
    header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Cost" />
    ),
    cell: ({ row }) => formatCurrency(row.getValue("cost"))
  },
  {
    accessorKey: "impressions",
    header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Impressions" />
    ),
    cell: ({ row }) => formatNumber(row.getValue("impressions"))
  },
  {
    accessorKey: "ctr",
    header: ({ column }) => (
        <DataTableColumnHeader column={column} title="CTR" />
    ),
    cell: ({ row }) => `${row.getValue("ctr")}%`
  },
]