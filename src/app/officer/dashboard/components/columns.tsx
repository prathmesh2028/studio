"use client";

import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { CheckCircle2, Clock, XCircle, MoreHorizontal, AlertTriangle } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import type { Submission, User } from "@/lib/data";
import { DataTableRowActions } from "./data-table-row-actions";
import { Checkbox } from "@/components/ui/checkbox";

type SubmissionWithUser = Submission & {
  beneficiaryName?: string;
  beneficiaryAvatar?: string;
};

const statusConfig = {
    Pending: { icon: Clock, className: "text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-900/50" },
    Approved: { icon: CheckCircle2, className: "text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/50" },
    Rejected: { icon: XCircle, className: "text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/50" },
};

export const columns: ColumnDef<SubmissionWithUser>[] = [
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
    accessorKey: "beneficiaryName",
    header: "Beneficiary",
    cell: ({ row }) => (
      <div className="flex items-center gap-3">
        <Avatar>
          <AvatarImage src={row.original.beneficiaryAvatar} />
          <AvatarFallback>{row.original.beneficiaryName?.charAt(0) ?? 'U'}</AvatarFallback>
        </Avatar>
        <span className="font-medium">{row.original.beneficiaryName}</span>
      </div>
    ),
  },
  {
    accessorKey: "loanId",
    header: "Loan ID",
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as "Pending" | "Approved" | "Rejected";
      const config = statusConfig[status];
      const Icon = config.icon;
      return (
        <Badge variant="outline" className={`gap-2 ${config.className}`}>
          <Icon className="h-4 w-4" />
          <span>{status}</span>
        </Badge>
      );
    },
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
  },
  {
    accessorKey: "aiFlags",
    header: "AI Validation",
    cell: ({ row }) => {
        const flags = row.original.aiFlags;
        if (flags.length === 0) return <span>-</span>;
        return (
            <Badge variant="destructive" className="gap-1.5 pl-1.5">
                <AlertTriangle className="h-3.5 w-3.5" />
                {flags.length} Flag{flags.length > 1 ? 's' : ''}
            </Badge>
        )
    }
  },
  {
    accessorKey: "timestamp",
    header: "Submission Date",
    cell: ({ row }) => format(new Date(row.getValue("timestamp")), "dd MMM, yyyy"),
  },
  {
    id: "actions",
    cell: ({ row }) => <DataTableRowActions row={row} />,
  },
];
