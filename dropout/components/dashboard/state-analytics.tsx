"use client";

import { useMemo, useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  ComposedChart,
  ScatterChart,
  Scatter,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart3, TrendingUp } from "lucide-react";
import StateDataTable from "./state-data-table";

// Custom Tooltip - Pink for most charts
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-pink-600 border border-pink-400 rounded-lg p-3 shadow-xl">
        <p className="text-white font-semibold text-sm">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p
            key={index}
            style={{ color: entry.color }}
            className="text-sm font-medium"
          >
            {entry.name}: {typeof entry.value === "number" ? entry.value.toFixed(2) : entry.value}%
          </p>
        ))}
      </div>
    );
  }
  return null;
};

// State Comparison Tooltip - Black/Original
const StateComparisonTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900 border border-slate-700 rounded-lg p-3 shadow-xl">
        <p className="text-slate-200 font-semibold text-sm">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p
            key={index}
            style={{ color: entry.color }}
            className="text-sm font-medium"
          >
            {entry.name}: {typeof entry.value === "number" ? entry.value.toFixed(2) : entry.value}%
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const StatBox = ({ label, value, unit, color, icon: Icon }: any) => (
  <Card className="relative overflow-hidden hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-slate-800 to-slate-900 hover:from-slate-700 hover:to-slate-800 shadow-lg">
    <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -mr-12 -mt-12" />
    <CardContent className="pt-6 relative z-10">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          {Icon && <Icon className={`w-5 h-5 ${color.icon}`} />}
          <p className="text-slate-300 text-sm font-semibold">{label}</p>
        </div>
      </div>
      <div className="space-y-3">
        <div className="flex items-baseline gap-2">
          <p className={`text-3xl font-bold ${color.text}`}>{value}</p>
          {unit && <p className={`text-slate-400 text-sm`}>{unit}</p>}
        </div>
      </div>
    </CardContent>
  </Card>
);

export default function StateAnalytics({ data }: { data: any[] }) {
  const [selectedYear, setSelectedYear] = useState<string>("");
  const [selectedState, setSelectedState] = useState<string>("");
  const [excludeIndia, setExcludeIndia] = useState(true);

  useEffect(() => {
    if (data.length > 0 && !selectedYear) {
      const uniqueYears = [...new Set(data.map((d) => d.year))];
      setSelectedYear(uniqueYears[uniqueYears.length - 1]);
    }
  }, [data, selectedYear]);

  // Get unique years and states (excluding India)
  const { uniqueYears, uniqueStates } = useMemo(() => {
    const years = [...new Set(data.map((d) => d.year))].sort();
    const states = [...new Set(data.map((d) => d.state))].sort().filter((s) => s !== "India");
    return { uniqueYears: years, uniqueStates: states };
  }, [data]);

  // Set default state on first load
  useEffect(() => {
    if (uniqueStates.length > 0 && !selectedState) {
      setSelectedState(uniqueStates[0]);
    }
  }, [uniqueStates, selectedState]);

  // Filter data by selected year, optionally excluding India
  const filteredData = useMemo(() => {
    let filtered = data.filter((d) => d.year === selectedYear);
    if (excludeIndia) {
      filtered = filtered.filter((d) => d.state !== "India");
    }
    return filtered;
  }, [data, selectedYear, excludeIndia]);

  // Calculate average dropout rates
  const stats = useMemo(() => {
    const stats = {
      avgPrimaryTotal: 0,
      avgUpperTotal: 0,
      avgSecondaryTotal: 0,
      avgAllLevels: 0,
    };

    if (filteredData.length === 0) return stats;

    stats.avgPrimaryTotal =
      filteredData.reduce((sum, d) => sum + d.primaryTotal, 0) /
      filteredData.length;
    stats.avgUpperTotal =
      filteredData.reduce((sum, d) => sum + d.upperTotal, 0) /
      filteredData.length;
    stats.avgSecondaryTotal =
      filteredData.reduce((sum, d) => sum + d.secondaryTotal, 0) /
      filteredData.length;
    stats.avgAllLevels =
      (stats.avgPrimaryTotal +
        stats.avgUpperTotal +
        stats.avgSecondaryTotal) /
      3;

    return stats;
  }, [filteredData]);

  // Data for state comparison by education level
  const stateComparisonData = useMemo(() => {
    return filteredData
      .map((d) => ({
        state: d.state.substring(0, 15), // Truncate long names
        fullState: d.state,
        Primary: parseFloat(d.primaryTotal.toFixed(2)),
        Upper: parseFloat(d.upperTotal.toFixed(2)),
        Secondary: parseFloat(d.secondaryTotal.toFixed(2)),
        avg: parseFloat(
          ((d.primaryTotal + d.upperTotal + d.secondaryTotal) / 3).toFixed(2)
        ),
      }))
      .sort((a, b) => b.avg - a.avg);
  }, [filteredData]);

  // Selected state data
  const selectedStateData = useMemo(() => {
    return data.find((d) => d.state === selectedState && d.year === selectedYear);
  }, [data, selectedState, selectedYear]);

  // Education level comparison for selected state
  const educationLevelComparison = useMemo(() => {
    return [
      {
        level: "Primary",
        Boys: selectedStateData?.primaryBoys || 0,
        Girls: selectedStateData?.primaryGirls || 0,
        Total: selectedStateData?.primaryTotal || 0,
      },
      {
        level: "Upper Primary",
        Boys: selectedStateData?.upperBoys || 0,
        Girls: selectedStateData?.upperGirls || 0,
        Total: selectedStateData?.upperTotal || 0,
      },
      {
        level: "Secondary",
        Boys: selectedStateData?.secondaryBoys || 0,
        Girls: selectedStateData?.secondaryGirls || 0,
        Total: selectedStateData?.secondaryTotal || 0,
      },
    ];
  }, [selectedStateData]);

  // Trend data over years for selected state
  const trendData = useMemo(() => {
    return data
      .filter((d) => d.state === selectedState)
      .sort((a, b) => a.year.localeCompare(b.year))
      .map((d) => ({
        year: d.year,
        Primary: parseFloat(d.primaryTotal.toFixed(2)),
        Upper: parseFloat(d.upperTotal.toFixed(2)),
        Secondary: parseFloat(d.secondaryTotal.toFixed(2)),
      }));
  }, [data, selectedState]);

  // Gender comparison for selected state
  const genderComparison = useMemo(() => {
    if (!selectedStateData) return [];
    return [
      {
        level: "Primary",
        Boys: selectedStateData.primaryBoys,
        Girls: selectedStateData.primaryGirls,
      },
      {
        level: "Upper",
        Boys: selectedStateData.upperBoys,
        Girls: selectedStateData.upperGirls,
      },
      {
        level: "Secondary",
        Boys: selectedStateData.secondaryBoys,
        Girls: selectedStateData.secondaryGirls,
      },
    ];
  }, [selectedStateData]);

  return (
    <div className="min-h-screen bg-transparent">
      <div className="flex-1 p-6 md:p-8 lg:p-10">
        <div className="max-w-7xl mx-auto space-y-10">
          {/* Header */}
          <div className="space-y-3">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-lg shadow-lg shadow-blue-500/30">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent">
                State Dropout Analytics
              </h1>
            </div>
            <p className="text-slate-300 text-lg">
              Comprehensive analysis of student dropout rates across Indian states and education levels
            </p>
          </div>

          {/* Filters */}
          <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-xl p-4 border border-slate-700 flex flex-wrap gap-4 items-center">
            <div className="flex items-center gap-2">
              <label className="text-slate-300 font-medium">Year:</label>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="bg-slate-700 text-white rounded px-3 py-2 border border-slate-600"
              >
                {uniqueYears.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <label className="text-slate-300 font-medium">Choose State:</label>
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="bg-slate-700 text-white rounded px-3 py-2 border border-slate-600"
              >
                {uniqueStates.map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
            </div>

            <label className="flex items-center gap-2 ml-auto cursor-pointer">
              <input
                type="checkbox"
                checked={!excludeIndia}
                onChange={(e) => setExcludeIndia(!e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-slate-300">Include National Average</span>
            </label>
          </div>

          {/* KPI Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatBox
              label="Avg Primary Dropout"
              value={stats.avgPrimaryTotal.toFixed(2)}
              unit="%"
              icon={BarChart3}
              color={{ text: "text-blue-400", icon: "text-blue-400" }}
            />
            <StatBox
              label="Avg Upper Primary"
              value={stats.avgUpperTotal.toFixed(2)}
              unit="%"
              icon={BarChart3}
              color={{ text: "text-cyan-400", icon: "text-cyan-400" }}
            />
            <StatBox
              label="Avg Secondary"
              value={stats.avgSecondaryTotal.toFixed(2)}
              unit="%"
              icon={BarChart3}
              color={{ text: "text-orange-400", icon: "text-orange-400" }}
            />
            <StatBox
              label="Overall Average"
              value={stats.avgAllLevels.toFixed(2)}
              unit="%"
              icon={TrendingUp}
              color={{ text: "text-green-400", icon: "text-green-400" }}
            />
          </div>

          {/* State Comparison */}
          <Card className="border-0 shadow-2xl bg-gradient-to-br from-slate-800 to-slate-900">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <div className="w-1.5 h-6 bg-gradient-to-b from-blue-400 to-cyan-500 rounded-full shadow-lg" />
                State Comparison - Dropout Rates by Education Level
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer
                width="100%"
                height={Math.min(600, stateComparisonData.length * 30)}
              >
                <BarChart
                  data={stateComparisonData}
                  layout="vertical"
                  margin={{ top: 5, right: 30, left: 150, bottom: 5 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#2d3748"
                    opacity={0.5}
                  />
                  <XAxis type="number" stroke="#64748b" />
                  <YAxis
                    dataKey="state"
                    type="category"
                    width={140}
                    tick={{ fontSize: 11, fill: "#94a3b8" }}
                  />
                  <Tooltip content={<StateComparisonTooltip />} />
                  <Legend wrapperStyle={{ color: "#ffffff" }} />
                  <Bar dataKey="Primary" fill="#3b82f6" radius={[0, 8, 8, 0]} />
                  <Bar dataKey="Upper" fill="#06b6d4" radius={[0, 8, 8, 0]} />
                  <Bar
                    dataKey="Secondary"
                    fill="#f97316"
                    radius={[0, 8, 8, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Selected State Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Education Level Breakdown */}
            <Card className="border-0 shadow-2xl bg-gradient-to-br from-slate-800 to-slate-900">
              <CardHeader>
                <CardTitle className="text-white">
                  {selectedState} - Education Level Breakdown ({selectedYear})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={educationLevelComparison}>
                    <defs>
                      <linearGradient
                        id="grad1"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#60a5fa"
                          stopOpacity={0.9}
                        />
                        <stop
                          offset="100%"
                          stopColor="#3b82f6"
                          stopOpacity={0.7}
                        />
                      </linearGradient>
                      <linearGradient
                        id="grad2"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#22d3ee"
                          stopOpacity={0.9}
                        />
                        <stop
                          offset="100%"
                          stopColor="#06b6d4"
                          stopOpacity={0.7}
                        />
                      </linearGradient>
                      <linearGradient
                        id="grad3"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#fb923c"
                          stopOpacity={0.9}
                        />
                        <stop
                          offset="100%"
                          stopColor="#f97316"
                          stopOpacity={0.7}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#2d3748"
                      opacity={0.5}
                    />
                    <XAxis dataKey="level" stroke="#64748b" />
                    <YAxis stroke="#64748b" label={{ value: "Dropout %" }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ color: "#ffffff" }} />
                    <Bar dataKey="Boys" fill="url(#grad1)" radius={[8, 8, 0, 0]} />
                    <Bar dataKey="Girls" fill="url(#grad2)" radius={[8, 8, 0, 0]} />
                    <Bar dataKey="Total" fill="url(#grad3)" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Trend Over Years */}
            {trendData.length > 1 && (
              <Card className="border-0 shadow-2xl bg-gradient-to-br from-slate-800 to-slate-900">
                <CardHeader>
                  <CardTitle className="text-white">
                    {selectedState} - Trend Over Years
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={350}>
                    <LineChart data={trendData}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="#2d3748"
                        opacity={0.5}
                      />
                      <XAxis dataKey="year" stroke="#64748b" />
                      <YAxis stroke="#64748b" label={{ value: "Dropout %" }} />
                      <Tooltip content={<StateComparisonTooltip />} />
                      <Legend wrapperStyle={{ color: "#ffffff" }} />
                      <Line
                        type="monotone"
                        dataKey="Primary"
                        stroke="#3b82f6"
                        strokeWidth={2}
                        isAnimationActive
                      />
                      <Line
                        type="monotone"
                        dataKey="Upper"
                        stroke="#06b6d4"
                        strokeWidth={2}
                        isAnimationActive
                      />
                      <Line
                        type="monotone"
                        dataKey="Secondary"
                        stroke="#f97316"
                        strokeWidth={2}
                        isAnimationActive
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Gender Comparison */}
          <Card className="border-0 shadow-2xl bg-gradient-to-br from-slate-800 to-slate-900">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <div className="w-1.5 h-6 bg-gradient-to-b from-pink-400 to-purple-500 rounded-full shadow-lg" />
                Gender Comparison - {selectedState} ({selectedYear})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={genderComparison}>
                  <defs>
                    <linearGradient
                      id="boyGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.9} />
                      <stop offset="100%" stopColor="#1e40af" stopOpacity={0.7} />
                    </linearGradient>
                    <linearGradient
                      id="girlGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#ec4899" stopOpacity={0.9} />
                      <stop offset="100%" stopColor="#be185d" stopOpacity={0.7} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#2d3748"
                    opacity={0.5}
                  />
                  <XAxis dataKey="level" stroke="#64748b" />
                  <YAxis stroke="#64748b" label={{ value: "Dropout %" }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ color: "#ffffff" }} />
                  <Bar
                    dataKey="Boys"
                    fill="url(#boyGradient)"
                    radius={[8, 8, 0, 0]}
                  />
                  <Bar
                    dataKey="Girls"
                    fill="url(#girlGradient)"
                    radius={[8, 8, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Data Table */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg shadow-lg shadow-cyan-500/30">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-white">
                  Complete Dataset
                </h2>
                <p className="text-slate-300 text-sm">
                  All states and education levels - Year: {selectedYear}
                </p>
              </div>
            </div>
            <StateDataTable data={filteredData} year={selectedYear} />
          </div>
        </div>
      </div>
    </div>
  );
}
