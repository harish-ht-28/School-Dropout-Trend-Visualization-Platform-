"use client";

import { useState, useMemo } from "react";
import { ChevronUp, ChevronDown, Search } from "lucide-react";

export default function DataTable({ data }: { data: any[] }) {
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' } | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const columns = data.length > 0 ? Object.keys(data[0]).filter(col => col !== 'reason').slice(0, 10) : [];

  const filteredData = useMemo(() => {
    return data.filter(row =>
      Object.values(row).some(val =>
        String(val).toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  }, [data, searchTerm]);

  const sortedData = useMemo(() => {
    let sorted = [...filteredData];
    if (sortConfig) {
      sorted.sort((a, b) => {
        const aVal = a[sortConfig.key];
        const bVal = b[sortConfig.key];

        if (typeof aVal === 'number' && typeof bVal === 'number') {
          return sortConfig.direction === 'asc' ? aVal - bVal : bVal - aVal;
        }

        const aStr = String(aVal).toLowerCase();
        const bStr = String(bVal).toLowerCase();
        return sortConfig.direction === 'asc'
          ? aStr.localeCompare(bStr)
          : bStr.localeCompare(aStr);
      });
    }
    return sorted;
  }, [filteredData, sortConfig]);

  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return sortedData.slice(start, start + itemsPerPage);
  }, [sortedData, currentPage]);

  const totalPages = Math.ceil(sortedData.length / itemsPerPage);

  const handleSort = (key: string) => {
    setSortConfig(prev => {
      if (prev?.key === key) {
        return { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' };
      }
      return { key, direction: 'asc' };
    });
  };

  const getRowColor = (rowData: any) => {
    if (rowData.Target === "Dropout" || rowData.dropout === 1) {
      return "hover:bg-red-500/10 border-l-4 border-red-500/50";
    }
    return "hover:bg-green-500/10 border-l-4 border-green-500/50";
  };

  const getCellColor = (colName: string, value: any) => {
    if (colName.toLowerCase().includes("dropout") && value === 1) {
      return "text-red-400 font-semibold";
    }
    if (colName === "Target" && value === "Dropout") {
      return "text-red-400 font-semibold";
    }
    if (colName === "Target" && value === "Graduate") {
      return "text-green-400 font-semibold";
    }
    return "text-slate-300";
  };

  const formatCellValue = (colName: string, value: any) => {
    if (colName.toLowerCase() === "year" && typeof value === "number") {
      return Math.floor(value).toString();
    }
    if (typeof value === "number") {
      return value.toFixed(2);
    }
    return String(value);
  };

  if (data.length === 0) {
    return <div className="text-center text-slate-400">No data available</div>;
  }

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
        <input
          type="text"
          placeholder="Search student data..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
          className="w-full pl-10 pr-4 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        />
      </div>

      {/* Table Container */}
      <div className="overflow-hidden rounded-lg border border-slate-700/50 shadow-2xl">
        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            {/* Header */}
            <thead>
              <tr className="bg-gradient-to-r from-slate-800 to-slate-900 border-b border-slate-700">
                {columns.map((col) => (
                  <th
                    key={col}
                    onClick={() => handleSort(col)}
                    className="px-6 py-4 text-left text-sm font-semibold text-slate-200 cursor-pointer hover:bg-slate-700/50 transition-colors group"
                  >
                    <div className="flex items-center gap-2">
                      <span>{col}</span>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                        {sortConfig?.key === col ? (
                          sortConfig.direction === 'asc' ? (
                            <ChevronUp className="w-4 h-4 text-blue-400" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-blue-400" />
                          )
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-500" />
                        )}
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            {/* Body */}
            <tbody className="divide-y divide-slate-700/50">
              {paginatedData.map((row, idx) => (
                <tr
                  key={idx}
                  className={`bg-slate-900/50 transition-all duration-200 ${getRowColor(row)}`}
                >
                  {columns.map((col) => (
                    <td
                      key={`${idx}-${col}`}
                      className={`px-6 py-4 text-sm ${getCellColor(col, row[col])}`}
                    >
                      {formatCellValue(col, row[col])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination and Info */}
      <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-slate-800 to-slate-900 rounded-lg border border-slate-700/50">
        <div className="text-sm text-slate-300">
          Showing <span className="font-semibold text-slate-100">{(currentPage - 1) * itemsPerPage + 1}</span> to{" "}
          <span className="font-semibold text-slate-100">{Math.min(currentPage * itemsPerPage, sortedData.length)}</span> of{" "}
          <span className="font-semibold text-slate-100">{sortedData.length}</span> results
        </div>

        {/* Pagination Controls */}
        <div className="flex gap-2">
          <button
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed text-white transition-colors text-sm font-medium"
          >
            Previous
          </button>

          <div className="flex items-center gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  currentPage === page
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-500/50"
                    : "bg-slate-700 hover:bg-slate-600 text-slate-200"
                }`}
              >
                {page}
              </button>
            ))}
          </div>

          <button
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed text-white transition-colors text-sm font-medium"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
