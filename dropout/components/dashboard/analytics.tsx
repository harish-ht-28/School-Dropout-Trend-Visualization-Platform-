"use client";

import { useMemo, useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  ComposedChart,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Users, LogOut, BarChart3 } from "lucide-react";
import DataTable from "./data-table";

// Custom Tooltip Component
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900 border border-slate-700 rounded-lg p-3 shadow-xl">
        <p className="text-slate-200 font-semibold text-sm">{label || payload[0]?.name}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} style={{ color: entry.color }} className="text-sm font-medium">
            {entry.name}: {typeof entry.value === 'number' ? entry.value.toFixed(0) : entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

// Custom Pie Chart Label
const PieChartLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, name, value, total }: any) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * Math.PI / 180);
  const y = cy + radius * Math.sin(-midAngle * Math.PI / 180);

  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor={x > cx ? 'start' : 'end'}
      dominantBaseline="central"
      className="font-semibold text-xs drop-shadow-lg"
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

const StatBox = ({ label, value, unit, percentage, color, icon: Icon }: any) => (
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
          <p className={`text-4xl font-bold ${color.text}`}>
            {value}
          </p>
          {unit && <p className={`text-slate-400 text-sm`}>{unit}</p>}
        </div>
        {percentage && (
          <Badge variant="secondary" className="text-xs bg-slate-700 text-slate-100 hover:bg-slate-600">
            {percentage}
          </Badge>
        )}
      </div>
    </CardContent>
  </Card>
);

export default function ProfessionalDashboard({ data }: { data: any[] }) {
  // Debug logging
  useEffect(() => {
    if (data.length > 0) {
      console.log('=== DASHBOARD DATA DEBUG ===');
      console.log('Total records:', data.length);
      console.log('Sample record:', data[0]);
      console.log('Dropout value types:', data.map(d => ({ dropout: d.dropout, type: typeof d.dropout })).slice(0, 5));
      console.log('All unique dropout values:', [...new Set(data.map(d => d.dropout))]);
    }
  }, [data]);

  const stats = useMemo(() => {
    const total = data.length;
    const dropouts = data.filter((d) => d.dropout === 1).length;
    const retained = data.filter((d) => d.dropout === 0).length;
    const dropoutRate = total > 0 ? ((dropouts / total) * 100).toFixed(1) : 0;

    console.log('Stats calculated:', { total, dropouts, retained, dropoutRate });
    return { total, dropouts, retained, dropoutRate };
  }, [data]);

  const districtData = useMemo(() => {
    const grouped: { [key: string]: number } = {};
    data.forEach((d) => {
      grouped[d.district] = (grouped[d.district] || 0) + (d.dropout === 1 ? 1 : 0);
    });
    const result = Object.entries(grouped)
      .map(([name, dropouts]) => ({ name, dropouts }))
      .sort((a, b) => b.dropouts - a.dropouts);
    
    console.log('District data grouped:', grouped);
    console.log('District data result:', result);
    return result;
  }, [data]);

  const reasonData = useMemo(() => {
    const grouped: { [key: string]: number } = {};
    data.forEach((d) => {
      if (d.dropout === 1) {
        grouped[d.reason] = (grouped[d.reason] || 0) + 1;
      }
    });
    const result = Object.entries(grouped)
      .map(([name, count]) => ({ name, dropouts: count }))
      .sort((a, b) => b.dropouts - a.dropouts);
    console.log('Reason data result:', result);
    return result;
  }, [data]);

  const genderData = useMemo(() => {
    const groupedByGender: { [key: string]: { dropout: number; retained: number } } = {};
    data.forEach((d) => {
      const gender = d.gender || "Unknown";
      if (!groupedByGender[gender]) {
        groupedByGender[gender] = { dropout: 0, retained: 0 };
      }
      if (d.dropout === 1) {
        groupedByGender[gender].dropout += 1;
      } else {
        groupedByGender[gender].retained += 1;
      }
    });
    const result = Object.entries(groupedByGender).map(([name, counts]) => ({
      name,
      ...counts,
    }));
    console.log('Gender data result:', result);
    return result;
  }, [data]);

  const gradeData = useMemo(() => {
    const grouped: { [key: string]: number } = {};
    data.forEach((d) => {
      const level = d.level || "Unknown";
      grouped[level] = (grouped[level] || 0) + (d.dropout === 1 ? 1 : 0);
    });
    const result = Object.entries(grouped)
      .map(([level, dropouts]) => ({ level, dropouts }))
      .sort((a, b) => b.dropouts - a.dropouts);
    console.log('Education level data result:', result);
    return result;
  }, [data]);

  const yearData = useMemo(() => {
    const grouped: { [key: number]: { dropout: number; retained: number } } = {};
    data.forEach((d) => {
      if (!grouped[d.year]) {
        grouped[d.year] = { dropout: 0, retained: 0 };
      }
      if (d.dropout === 1) {
        grouped[d.year].dropout += 1;
      } else {
        grouped[d.year].retained += 1;
      }
    });
    const result = Object.entries(grouped)
      .map(([year, counts]) => ({
        year: parseInt(year),
        ...counts,
      }))
      .sort((a, b) => a.year - b.year);
    console.log('Year data result:', result);
    return result;
  }, [data]);

  const overallStatus = useMemo(
    () => [
      { name: "Retained", value: stats.retained, fill: "#10b981" },
      { name: "Dropped Out", value: stats.dropouts, fill: "#ef4444" },
    ],
    [stats]
  );

  return (
    <div className="min-h-screen bg-transparent">
      <div className="flex-1 p-6 md:p-8 lg:p-10">
        <div className="max-w-7xl mx-auto space-y-10">
          {/* Header Section */}
          <div className="space-y-3">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-lg shadow-lg shadow-blue-500/30">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent">
                Student Analytics
              </h1>
            </div>
            <p className="text-slate-300 text-lg">
              Comprehensive analysis of student enrollment and dropout patterns
            </p>
          </div>

          {/* KPI Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatBox
              label="Total Students"
              value={stats.total}
              icon={Users}
              color={{ text: "text-blue-400", icon: "text-blue-400" }}
            />
            <StatBox
              label="Retained"
              value={stats.retained}
              percentage={`${((stats.retained / stats.total) * 100).toFixed(1)}% of total`}
              icon={TrendingUp}
              color={{ text: "text-green-400", icon: "text-green-400" }}
            />
            <StatBox
              label="Dropped Out"
              value={stats.dropouts}
              percentage={`${stats.dropoutRate}% dropout rate`}
              icon={LogOut}
              color={{ text: "text-red-400", icon: "text-red-400" }}
            />
            <StatBox
              label="Dropout Rate"
              value={`${stats.dropoutRate}%`}
              icon={BarChart3}
              color={{ text: "text-orange-400", icon: "text-orange-400" }}
            />
          </div>

          {/* Main Visualizations - Row 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Overall Status */}
            <Card className="border-0 shadow-2xl hover:shadow-3xl transition-all duration-300 bg-gradient-to-br from-slate-800 to-slate-900 overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <CardHeader className="relative z-10">
                <CardTitle className="flex items-center gap-2 text-white">
                  <div className="w-1.5 h-6 bg-gradient-to-b from-green-400 to-red-500 rounded-full shadow-lg" />
                  Overall Status
                </CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={overallStatus}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={PieChartLabel}
                      outerRadius={100}
                      innerRadius={50}
                      fill="#8884d8"
                      dataKey="value"
                      animationDuration={800}
                    >
                      {overallStatus.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Dropouts by States */}
            <Card className="border-0 shadow-2xl hover:shadow-3xl transition-all duration-300 bg-gradient-to-br from-slate-800 to-slate-900 overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <CardHeader className="relative z-10">
                <CardTitle className="flex items-center gap-2 text-white">
                  <div className="w-1.5 h-6 bg-red-500 rounded-full shadow-lg shadow-red-500/50" />
                  Dropouts by States
                </CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={Math.max(300, districtData.length * 25)}>
                  <BarChart
                    data={districtData}
                    layout="vertical"
                    margin={{ top: 5, right: 30, left: 150, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" opacity={0.5} />
                    <XAxis type="number" stroke="#64748b" tick={{ fontSize: 12, fill: "#94a3b8" }} />
                    <YAxis dataKey="name" type="category" width={140} tick={{ fontSize: 12, fill: "#94a3b8" }} stroke="#64748b" />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="dropouts" fill="#ef4444" name="Dropouts" radius={[0, 8, 8, 0]} animationDuration={800} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Row 2 - Reason and Gender */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Dropout Reasons */}
            <Card className="border-0 shadow-2xl hover:shadow-3xl transition-all duration-300 bg-gradient-to-br from-slate-800 to-slate-900 overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <CardHeader className="relative z-10">
                <CardTitle className="flex items-center gap-2 text-white">
                  <div className="w-1.5 h-6 bg-purple-500 rounded-full shadow-lg shadow-purple-500/50" />
                  Primary Dropout Reasons
                </CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={reasonData}>
                    <defs>
                      <linearGradient id="purpleGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#c084fc" stopOpacity={0.9} />
                        <stop offset="100%" stopColor="#9333ea" stopOpacity={0.7} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" opacity={0.5} />
                    <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} stroke="#64748b" tick={{ fontSize: 11, fill: "#94a3b8" }} />
                    <YAxis stroke="#64748b" tick={{ fill: "#94a3b8" }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="dropouts" fill="url(#purpleGradient)" name="Students" radius={[8, 8, 0, 0]} animationDuration={800} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Gender Analysis */}
            <Card className="border-0 shadow-2xl hover:shadow-3xl transition-all duration-300 bg-gradient-to-br from-slate-800 to-slate-900 overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-transparent to-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <CardHeader className="relative z-10">
                <CardTitle className="flex items-center gap-2 text-white">
                  <div className="w-1.5 h-6 bg-gradient-to-b from-green-400 to-red-500 rounded-full shadow-lg" />
                  Analysis by Gender
                </CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={genderData}>
                    <defs>
                      <linearGradient id="greenGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#4ade80" stopOpacity={0.9} />
                        <stop offset="100%" stopColor="#22c55e" stopOpacity={0.7} />
                      </linearGradient>
                      <linearGradient id="redGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#f87171" stopOpacity={0.9} />
                        <stop offset="100%" stopColor="#ef4444" stopOpacity={0.7} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" opacity={0.5} />
                    <XAxis dataKey="name" stroke="#64748b" tick={{ fill: "#94a3b8" }} />
                    <YAxis stroke="#64748b" tick={{ fill: "#94a3b8" }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ paddingTop: "20px", color: "#e2e8f0" }} />
                    <Bar dataKey="retained" stackId="a" fill="url(#greenGradient)" name="Retained" radius={[8, 8, 0, 0]} animationDuration={800} />
                    <Bar dataKey="dropout" stackId="a" fill="url(#redGradient)" name="Dropped Out" radius={[8, 8, 0, 0]} animationDuration={800} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Row 3 - Grade and Year */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Dropouts by Education Level */}
            <Card className="border-0 shadow-2xl hover:shadow-3xl transition-all duration-300 bg-gradient-to-br from-slate-800 to-slate-900 overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <CardHeader className="relative z-10">
                <CardTitle className="flex items-center gap-2 text-white">
                  <div className="w-1.5 h-6 bg-amber-500 rounded-full shadow-lg shadow-amber-500/50" />
                  Dropouts by Education Level
                </CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={gradeData}>
                    <defs>
                      <linearGradient id="amberGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#fbbf24" stopOpacity={0.9} />
                        <stop offset="100%" stopColor="#f59e0b" stopOpacity={0.7} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" opacity={0.5} />
                    <XAxis dataKey="level" stroke="#64748b" tick={{ fill: "#94a3b8" }} />
                    <YAxis stroke="#64748b" tick={{ fill: "#94a3b8" }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="dropouts" fill="url(#amberGradient)" name="Dropouts" radius={[8, 8, 0, 0]} animationDuration={800} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Trend by Year */}
            <Card className="border-0 shadow-2xl hover:shadow-3xl transition-all duration-300 bg-gradient-to-br from-slate-800 to-slate-900 overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <CardHeader className="relative z-10">
                <CardTitle className="flex items-center gap-2 text-white">
                  <div className="w-1.5 h-6 bg-gradient-to-b from-green-400 to-red-500 rounded-full shadow-lg" />
                  Trend Over Years
                </CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={yearData}>
                    <defs>
                      <linearGradient id="greenGradient2" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#4ade80" stopOpacity={0.9} />
                        <stop offset="100%" stopColor="#22c55e" stopOpacity={0.7} />
                      </linearGradient>
                      <linearGradient id="redGradient2" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#f87171" stopOpacity={0.9} />
                        <stop offset="100%" stopColor="#ef4444" stopOpacity={0.7} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" opacity={0.5} />
                    <XAxis dataKey="year" stroke="#64748b" tick={{ fill: "#94a3b8" }} />
                    <YAxis stroke="#64748b" tick={{ fill: "#94a3b8" }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ paddingTop: "20px", color: "#e2e8f0" }} />
                    <Bar dataKey="retained" fill="url(#greenGradient2)" name="Retained" radius={[8, 8, 0, 0]} animationDuration={800} />
                    <Bar dataKey="dropout" fill="url(#redGradient2)" name="Dropped Out" radius={[8, 8, 0, 0]} animationDuration={800} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Summary Insights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-0 shadow-2xl hover:shadow-3xl transition-shadow duration-300 bg-gradient-to-br from-blue-900/40 to-blue-950/40 backdrop-blur-sm border border-blue-500/20">
              <CardHeader>
                <CardTitle className="text-blue-100">Dataset Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-blue-200 text-sm leading-relaxed">
                  Analyzing <span className="font-semibold text-blue-300">{stats.total}</span> student records across multiple districts, grade levels, and years
                  with detailed dropout reason tracking.
                </p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-2xl hover:shadow-3xl transition-shadow duration-300 bg-gradient-to-br from-green-900/40 to-green-950/40 backdrop-blur-sm border border-green-500/20">
              <CardHeader>
                <CardTitle className="text-green-100">Success Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-green-200 text-sm leading-relaxed">
                  <span className="font-semibold text-green-300">{stats.retained}</span> students ({((stats.retained / stats.total) * 100).toFixed(1)}%) successfully
                  completed their programs, demonstrating institutional effectiveness.
                </p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-2xl hover:shadow-3xl transition-shadow duration-300 bg-gradient-to-br from-red-900/40 to-red-950/40 backdrop-blur-sm border border-red-500/20">
              <CardHeader>
                <CardTitle className="text-red-100">Areas of Concern</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-red-200 text-sm leading-relaxed">
                  <span className="font-semibold text-red-300">{stats.dropouts}</span> students ({stats.dropoutRate}%) left their programs. Focus on{" "}
                  <span className="font-semibold text-red-300">{reasonData[0]?.name || "primary reasons"}</span> for targeted interventions.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Data Table */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg shadow-lg shadow-cyan-500/30">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-white">Student Data</h2>
                <p className="text-slate-300 text-sm">Complete dataset with sorting and search capabilities</p>
              </div>
            </div>
            <DataTable data={data} />
          </div>
        </div>
      </div>
    </div>
  );
}
