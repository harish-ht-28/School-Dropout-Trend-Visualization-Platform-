"use client";

import { useMemo, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, ArrowUpDown } from "lucide-react";

type SortKey =
  | "state"
  | "primaryTotal"
  | "upperTotal"
  | "secondaryTotal"
  | "primaryBoys"
  | "primaryGirls"
  | "upperBoys"
  | "upperGirls"
  | "secondaryBoys"
  | "secondaryGirls";

type SortOrder = "asc" | "desc";

export default function StateDataTable({
  data,
  year,
}: {
  data: any[];
  year: string;
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("primaryTotal");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");

  const filteredAndSortedData = useMemo(() => {
    let filtered = data.filter((row) =>
      row.state.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return filtered.sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];

      if (typeof aVal === "string") {
        return sortOrder === "asc"
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal);
      }

      return sortOrder === "asc" ? aVal - bVal : bVal - aVal;
    });
  }, [data, searchTerm, sortKey, sortOrder]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortOrder("desc");
    }
  };

  const SortableHeader = ({
    label,
    sortKeyValue,
  }: {
    label: string;
    sortKeyValue: SortKey;
  }) => (
    <TableHead
      className="cursor-pointer hover:bg-slate-700 transition-colors"
      onClick={() => handleSort(sortKeyValue)}
    >
      <div className="flex items-center gap-2 justify-between">
        <span className="text-slate-200 font-semibold">{label}</span>
        {sortKey === sortKeyValue && (
          <ArrowUpDown
            className={`w-4 h-4 ${
              sortOrder === "asc" ? "text-blue-400" : "text-orange-400"
            }`}
          />
        )}
      </div>
    </TableHead>
  );

  const getRateColor = (rate: number) => {
    if (rate < 5) return "text-green-400";
    if (rate < 15) return "text-yellow-400";
    if (rate < 25) return "text-orange-400";
    return "text-red-400";
  };

  const getRateBadge = (rate: number) => {
    if (rate < 5)
      return (
        <Badge className="bg-green-900 text-green-100">
          {rate.toFixed(2)}%
        </Badge>
      );
    if (rate < 15)
      return (
        <Badge className="bg-yellow-900 text-yellow-100">
          {rate.toFixed(2)}%
        </Badge>
      );
    if (rate < 25)
      return (
        <Badge className="bg-orange-900 text-orange-100">
          {rate.toFixed(2)}%
        </Badge>
      );
    return (
      <Badge className="bg-red-900 text-red-100">
        {rate.toFixed(2)}%
      </Badge>
    );
  };

  return (
    <Card className="border-0 shadow-2xl bg-gradient-to-br from-slate-800 to-slate-900 overflow-hidden">
      <div className="p-6">
        {/* Search */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Search states..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-slate-700 border-slate-600 text-white placeholder-slate-400"
            />
          </div>
          <p className="text-slate-400 text-sm mt-2">
            {filteredAndSortedData.length} of {data.length} states • Year:{" "}
            {year}
          </p>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-slate-900/50">
              <TableRow className="border-slate-700 hover:bg-transparent">
                <SortableHeader label="State/UT" sortKeyValue="state" />
                <SortableHeader label="Primary Boys" sortKeyValue="primaryBoys" />
                <SortableHeader
                  label="Primary Girls"
                  sortKeyValue="primaryGirls"
                />
                <SortableHeader label="Primary Total" sortKeyValue="primaryTotal" />
                <SortableHeader label="Upper Boys" sortKeyValue="upperBoys" />
                <SortableHeader label="Upper Girls" sortKeyValue="upperGirls" />
                <SortableHeader label="Upper Total" sortKeyValue="upperTotal" />
                <SortableHeader
                  label="Secondary Boys"
                  sortKeyValue="secondaryBoys"
                />
                <SortableHeader
                  label="Secondary Girls"
                  sortKeyValue="secondaryGirls"
                />
                <SortableHeader
                  label="Secondary Total"
                  sortKeyValue="secondaryTotal"
                />
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAndSortedData.map((row, idx) => (
                <TableRow
                  key={idx}
                  className="border-slate-700 hover:bg-slate-700/50 transition-colors"
                >
                  <TableCell className="text-slate-200 font-medium">
                    {row.state}
                  </TableCell>
                  <TableCell className="text-right">
                    {getRateBadge(row.primaryBoys)}
                  </TableCell>
                  <TableCell className="text-right">
                    {getRateBadge(row.primaryGirls)}
                  </TableCell>
                  <TableCell className="text-right font-semibold">
                    {getRateBadge(row.primaryTotal)}
                  </TableCell>
                  <TableCell className="text-right">
                    {getRateBadge(row.upperBoys)}
                  </TableCell>
                  <TableCell className="text-right">
                    {getRateBadge(row.upperGirls)}
                  </TableCell>
                  <TableCell className="text-right font-semibold">
                    {getRateBadge(row.upperTotal)}
                  </TableCell>
                  <TableCell className="text-right">
                    {getRateBadge(row.secondaryBoys)}
                  </TableCell>
                  <TableCell className="text-right">
                    {getRateBadge(row.secondaryGirls)}
                  </TableCell>
                  <TableCell className="text-right font-semibold">
                    {getRateBadge(row.secondaryTotal)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {filteredAndSortedData.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-400">No states found matching your search.</p>
          </div>
        )}
      </div>
    </Card>
  );
}
