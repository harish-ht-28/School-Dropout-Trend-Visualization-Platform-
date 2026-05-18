"use client";

import { useState } from "react";
import { Users, TrendingDown, Award, AlertCircle } from "lucide-react";
import StatsCard from "@/components/dashboard/stats-card";
import DashboardCharts from "@/components/dashboard/dashboard-charts";

export default function DashboardContent({ data }: { data: any[] }) {
  const [selectedGender, setSelectedGender] = useState<string>("all");

  const stats = {
    totalStudents: data.length,
    dropouts: data.filter((d) => d.Target === "Dropout").length,
    graduates: data.filter((d) => d.Target === "Graduate").length,
    dropoutRate: (
      (data.filter((d) => d.Target === "Dropout").length / data.length) *
      100
    ).toFixed(1),
  };

  return (
    <div className="space-y-8">
      {/* Title and Description */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
          Dashboard Overview
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Analyze school dropout trends, patterns, and key insights from student data
        </p>
      </div>

      {/* Key Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Students"
          value={stats.totalStudents}
          icon={Users}
          color="bg-gradient-to-br from-blue-500 to-blue-600"
          description="Analyzed in this dataset"
        />
        <StatsCard
          title="Dropouts"
          value={stats.dropouts}
          icon={TrendingDown}
          color="bg-gradient-to-br from-red-500 to-red-600"
          description={`${stats.dropoutRate}% of total`}
        />
        <StatsCard
          title="Graduates"
          value={stats.graduates}
          icon={Award}
          color="bg-gradient-to-br from-green-500 to-green-600"
          description="Successfully completed"
        />
        <StatsCard
          title="Dropout Rate"
          value={`${stats.dropoutRate}%`}
          icon={AlertCircle}
          color="bg-gradient-to-br from-orange-500 to-orange-600"
          description="Overall percentage"
        />
      </div>

      {/* Filters Section */}
      <div className="bg-white dark:bg-slate-800 rounded-lg p-6 shadow-sm border border-slate-200 dark:border-slate-700">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
          Filters
        </h2>
        <div className="flex flex-wrap gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Gender
            </label>
            <select
              value={selectedGender}
              onChange={(e) => setSelectedGender(e.target.value)}
              className="px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Genders</option>
              <option value="1">Male</option>
              <option value="0">Female</option>
            </select>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
          Data Visualizations
        </h2>
        <DashboardCharts data={data} />
      </div>
    </div>
  );
}
