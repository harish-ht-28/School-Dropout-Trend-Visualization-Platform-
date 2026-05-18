"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Pie,
  PieChart,
  Tooltip,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart,
} from "recharts";

// Modern, vibrant color palette with better distinction
const COLORS = ["#0066FF", "#FF0066", "#00CC99", "#FFB800", "#9900FF", "#00CCFF"];
const PIE_COLORS = ["#0066FF", "#FF0066"];
const GRADIENT_COLORS = {
  pink: ["#FF4081", "#E91E63"],
  teal: ["#26C6DA", "#00BCD4"],
  amber: ["#FFC107", "#FF9800"], 
  blue: ["#2196F3", "#1976D2"],
  rose: ["#FF5252", "#F50057"],
  purple: ["#AB47BC", "#7B1FA2"],
  indigo: ["#5C6BC0", "#3F51B5"]
};

// Premium Custom Tooltip with EXCELLENT visibility - DARK THEME with GREEN & RED text
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900 border-3 border-slate-700 rounded-2xl p-6 shadow-2xl" style={{ boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.8)" }}>
        <p className="text-emerald-400 font-black text-lg mb-4 tracking-tight">{label || payload[0]?.name}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-start gap-4 mb-3 pb-3 border-b border-slate-600 last:border-b-0 last:mb-0 last:pb-0">
            <div className="flex-shrink-0">
              <div
                className="w-6 h-6 rounded-lg shadow-lg border-2"
                style={{ backgroundColor: entry.color, borderColor: entry.color }}
              />
            </div>
            <div className="flex-grow">
              <p className="text-red-400 text-sm font-bold uppercase tracking-wide">
                {entry.name}
              </p>
              <p className="text-green-400 font-black text-lg mt-1">
                {typeof entry.value === 'number' ? entry.value.toFixed(1) : entry.value}
              </p>
            </div>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function DashboardCharts({ data }: { data: any[] }) {
  const dropoutVsGraduate = data.reduce(
    (acc, curr) => {
      if (curr.Target === "Dropout") {
        acc[0].value += 1;
      } else if (curr.Target === "Graduate") {
        acc[1].value += 1;
      }
      return acc;
    },
    [
      { name: "Dropout", value: 0 },
      { name: "Graduate", value: 0 },
    ]
  );

  const dropoutByGender = data
    .filter((d) => d.Target === "Dropout")
    .reduce(
      (acc, curr) => {
        if (curr.Gender === 1) {
          acc[0].value += 1;
        } else {
          acc[1].value += 1;
        }
        return acc;
      },
      [
        { name: "Male", value: 0 },
        { name: "Female", value: 0 },
      ]
    );

  const dropoutByAge = data
    .filter((d) => d.Target === "Dropout")
    .reduce((acc, curr) => {
      const age = curr["Age at enrollment"];
      const existing = acc.find((a: { age: number; dropouts: number }) => a.age === age);
      if (existing) {
        existing.dropouts += 1;
      } else {
        acc.push({ age, dropouts: 1 });
      }
      return acc;
    }, [] as { age: number; dropouts: number }[])
    .sort((a: { age: number; dropouts: number }, b: { age: number; dropouts: number }) => a.age - b.age);

  const dropoutByScholarship = data
    .filter((d) => d.Target === "Dropout")
    .reduce(
      (acc, curr) => {
        if (curr["Scholarship holder"] === 1) {
          acc[0].value += 1;
        } else {
          acc[1].value += 1;
        }
        return acc;
      },
      [
        { name: "Scholarship", value: 0 },
        { name: "No Scholarship", value: 0 },
      ]
    );

  const dropoutByTuition = data
    .filter((d) => d.Target === "Dropout")
    .reduce(
      (acc, curr) => {
        if (curr["Tuition fees up to date"] === 1) {
          acc[0].value += 1;
        } else {
          acc[1].value += 1;
        }
        return acc;
      },
      [
        { name: "Up to date", value: 0 },
        { name: "Not up to date", value: 0 },
      ]
    );

  const academicPerformance = data.reduce(
    (acc, curr) => {
      const target = curr.Target;
      if (target === "Dropout") {
        acc.dropout.count += 1;
        acc.dropout.sem1_credited += curr["Curricular units 1st sem (credited)"];
        acc.dropout.sem1_enrolled += curr["Curricular units 1st sem (enrolled)"];
        acc.dropout.sem1_approved += curr["Curricular units 1st sem (approved)"];
        acc.dropout.sem2_credited += curr["Curricular units 2nd sem (credited)"];
        acc.dropout.sem2_enrolled += curr["Curricular units 2nd sem (enrolled)"];
        acc.dropout.sem2_approved += curr["Curricular units 2nd sem (approved)"];
      } else if (target === "Graduate") {
        acc.graduate.count += 1;
        acc.graduate.sem1_credited += curr["Curricular units 1st sem (credited)"];
        acc.graduate.sem1_enrolled += curr["Curricular units 1st sem (enrolled)"];
        acc.graduate.sem1_approved += curr["Curricular units 1st sem (approved)"];
        acc.graduate.sem2_credited += curr["Curricular units 2nd sem (credited)"];
        acc.graduate.sem2_enrolled += curr["Curricular units 2nd sem (enrolled)"];
        acc.graduate.sem2_approved += curr["Curricular units 2nd sem (approved)"];
      }
      return acc;
    },
    {
      dropout: {
        count: 0,
        sem1_credited: 0,
        sem1_enrolled: 0,
        sem1_approved: 0,
        sem2_credited: 0,
        sem2_enrolled: 0,
        sem2_approved: 0,
      },
      graduate: {
        count: 0,
        sem1_credited: 0,
        sem1_enrolled: 0,
        sem1_approved: 0,
        sem2_credited: 0,
        sem2_enrolled: 0,
        sem2_approved: 0,
      },
    }
  );

  const academicPerformanceData = [
    {
      name: "1st Sem Credited",
      dropout: academicPerformance.dropout.sem1_credited / academicPerformance.dropout.count,
      graduate: academicPerformance.graduate.sem1_credited / academicPerformance.graduate.count,
    },
    {
      name: "1st Sem Enrolled",
      dropout: academicPerformance.dropout.sem1_enrolled / academicPerformance.dropout.count,
      graduate: academicPerformance.graduate.sem1_enrolled / academicPerformance.graduate.count,
    },
    {
      name: "1st Sem Approved",
      dropout: academicPerformance.dropout.sem1_approved / academicPerformance.dropout.count,
      graduate: academicPerformance.graduate.sem1_approved / academicPerformance.graduate.count,
    },
    {
      name: "2nd Sem Credited",
      dropout: academicPerformance.dropout.sem2_credited / academicPerformance.dropout.count,
      graduate: academicPerformance.graduate.sem2_credited / academicPerformance.graduate.count,
    },
    {
      name: "2nd Sem Enrolled",
      dropout: academicPerformance.dropout.sem2_enrolled / academicPerformance.dropout.count,
      graduate: academicPerformance.graduate.sem2_enrolled / academicPerformance.graduate.count,
    },
    {
      name: "2nd Sem Approved",
      dropout: academicPerformance.dropout.sem2_approved / academicPerformance.dropout.count,
      graduate: academicPerformance.graduate.sem2_approved / academicPerformance.graduate.count,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-2">
      {/* Dropout vs. Graduate - Pie Chart */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl shadow-2xl border-2 border-blue-500/40 hover:border-blue-500/70 hover:shadow-2xl transition-all duration-500 group overflow-hidden">
        <div className="relative z-10 p-8">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-3 w-10 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full shadow-lg" />
              <h2 className="text-2xl font-black text-white tracking-tight">Dropout vs. Graduate</h2>
            </div>
            <p className="text-sm font-bold text-blue-300 ml-13">Overall Distribution Overview</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <defs>
                <filter id="shadow-pie-main">
                  <feDropShadow dx="0" dy="4" stdDeviation="8" floodOpacity="0.4" />
                </filter>
              </defs>
              <Pie
                data={dropoutVsGraduate}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={100}
                innerRadius={55}
                fill="#8884d8"
                dataKey="value"
                nameKey="name"
                animationDuration={800}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                filter="url(#shadow-pie-main)"
              >
                {dropoutVsGraduate.map((entry: any, index: number) => (
                  <Cell key={`cell-${index}`} fill={["#00D9FF", "#FF3366"][index]} style={{ filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.3))" }} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Dropout by Gender */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl shadow-2xl border-2 border-pink-500/40 hover:border-pink-500/70 hover:shadow-2xl transition-all duration-500 group overflow-hidden">
        <div className="relative z-10 p-8">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-3 w-10 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full shadow-lg" />
              <h2 className="text-2xl font-black text-white tracking-tight">Dropout by Gender</h2>
            </div>
            <p className="text-sm font-bold text-pink-300 ml-13">Gender-Based Analysis</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dropoutByGender} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <defs>
                <linearGradient id="pinkGradientMain" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FF3366" stopOpacity={1} />
                  <stop offset="100%" stopColor="#FF1744" stopOpacity={0.85} />
                </linearGradient>
                <filter id="shadow-pink-main">
                  <feDropShadow dx="0" dy="4" stdDeviation="6" floodOpacity="0.3" />
                </filter>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.4} />
              <XAxis dataKey="name" tick={{ fill: "#E0E7FF", fontSize: 13, fontWeight: 900 }} stroke="#475569" />
              <YAxis tick={{ fill: "#E0E7FF", fontSize: 13, fontWeight: 900 }} stroke="#475569" />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255, 51, 102, 0.15)" }} />
              <Bar dataKey="value" fill="url(#pinkGradientMain)" radius={[12, 12, 0, 0]} animationDuration={800} filter="url(#shadow-pink-main)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Dropout by Age */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl shadow-2xl border-2 border-cyan-500/40 hover:border-cyan-500/70 hover:shadow-2xl transition-all duration-500 group overflow-hidden">
        <div className="relative z-10 p-8">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-3 w-10 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-full shadow-lg" />
              <h2 className="text-2xl font-black text-white tracking-tight">Dropout by Age</h2>
            </div>
            <p className="text-sm font-bold text-cyan-300 ml-13">Age-Group Breakdown</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dropoutByAge} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <defs>
                <linearGradient id="tealGradientMain" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00D9FF" stopOpacity={1} />
                  <stop offset="100%" stopColor="#00C7FF" stopOpacity={0.85} />
                </linearGradient>
                <filter id="shadow-teal-main">
                  <feDropShadow dx="0" dy="4" stdDeviation="6" floodOpacity="0.3" />
                </filter>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.4} />
              <XAxis dataKey="age" tick={{ fill: "#E0E7FF", fontSize: 13, fontWeight: 900 }} stroke="#475569" />
              <YAxis tick={{ fill: "#E0E7FF", fontSize: 13, fontWeight: 900 }} stroke="#475569" />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(0, 217, 255, 0.15)" }} />
              <Bar dataKey="dropouts" fill="url(#tealGradientMain)" radius={[12, 12, 0, 0]} animationDuration={800} filter="url(#shadow-teal-main)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Dropout by Scholarship */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl shadow-2xl border-2 border-yellow-500/40 hover:border-yellow-500/70 hover:shadow-2xl transition-all duration-500 group overflow-hidden">
        <div className="relative z-10 p-8">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-3 w-10 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full shadow-lg" />
              <h2 className="text-2xl font-black text-white tracking-tight">Dropout by Scholarship</h2>
            </div>
            <p className="text-sm font-bold text-yellow-300 ml-13">Scholarship Status Impact</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dropoutByScholarship} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <defs>
                <linearGradient id="amberGradientMain" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFD600" stopOpacity={1} />
                  <stop offset="100%" stopColor="#FFA500" stopOpacity={0.85} />
                </linearGradient>
                <filter id="shadow-amber-main">
                  <feDropShadow dx="0" dy="4" stdDeviation="6" floodOpacity="0.3" />
                </filter>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.4} />
              <XAxis dataKey="name" tick={{ fill: "#E0E7FF", fontSize: 13, fontWeight: 900 }} stroke="#475569" />
              <YAxis tick={{ fill: "#E0E7FF", fontSize: 13, fontWeight: 900 }} stroke="#475569" />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255, 214, 0, 0.15)" }} />
              <Bar dataKey="value" fill="url(#amberGradientMain)" radius={[12, 12, 0, 0]} animationDuration={800} filter="url(#shadow-amber-main)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Dropout by Tuition Fees */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl shadow-2xl border-2 border-red-500/40 hover:border-red-500/70 hover:shadow-2xl transition-all duration-500 group overflow-hidden">
        <div className="relative z-10 p-8">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-3 w-10 bg-gradient-to-r from-red-400 to-orange-400 rounded-full shadow-lg" />
              <h2 className="text-2xl font-black text-white tracking-tight">Dropout by Tuition Fees</h2>
            </div>
            <p className="text-sm font-bold text-red-300 ml-13">Tuition Payment Status</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dropoutByTuition} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <defs>
                <linearGradient id="roseGradientMain" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FF3333" stopOpacity={1} />
                  <stop offset="100%" stopColor="#FF0000" stopOpacity={0.85} />
                </linearGradient>
                <filter id="shadow-rose-main">
                  <feDropShadow dx="0" dy="4" stdDeviation="6" floodOpacity="0.3" />
                </filter>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.4} />
              <XAxis dataKey="name" tick={{ fill: "#E0E7FF", fontSize: 13, fontWeight: 900 }} stroke="#475569" />
              <YAxis tick={{ fill: "#E0E7FF", fontSize: 13, fontWeight: 900 }} stroke="#475569" />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255, 51, 51, 0.15)" }} />
              <Bar dataKey="value" fill="url(#roseGradientMain)" radius={[12, 12, 0, 0]} animationDuration={800} filter="url(#shadow-rose-main)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Academic Performance */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl shadow-2xl border-2 border-purple-500/40 hover:border-purple-500/70 hover:shadow-2xl transition-all duration-500 group overflow-hidden col-span-1 md:col-span-2 lg:col-span-3">
        <div className="relative z-10 p-8">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-3 w-10 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full shadow-lg" />
              <h2 className="text-2xl font-black text-white tracking-tight">Academic Performance Comparison</h2>
            </div>
            <p className="text-sm font-bold text-purple-300 ml-13">Average Curricular Units: Dropouts vs Graduates</p>
          </div>
          <ResponsiveContainer width="100%" height={360}>
            <BarChart data={academicPerformanceData} margin={{ top: 10, right: 30, left: 10, bottom: 100 }}>
              <defs>
                <linearGradient id="dropoutGradMain" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FF3366" stopOpacity={1} />
                  <stop offset="100%" stopColor="#FF0066" stopOpacity={0.85} />
                </linearGradient>
                <linearGradient id="graduateGradMain" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00D9FF" stopOpacity={1} />
                  <stop offset="100%" stopColor="#00FFFF" stopOpacity={0.85} />
                </linearGradient>
                <filter id="shadow-acad-main">
                  <feDropShadow dx="0" dy="4" stdDeviation="6" floodOpacity="0.3" />
                </filter>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.4} />
              <XAxis 
                dataKey="name" 
                tick={{ fontSize: 12, fill: "#E0E7FF", fontWeight: 900 }} 
                stroke="#475569"
                angle={-45} 
                textAnchor="end" 
                height={120} 
              />
              <YAxis tick={{ fill: "#E0E7FF", fontSize: 13, fontWeight: 900 }} stroke="#475569" />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(168, 85, 247, 0.1)" }} />
              <Legend wrapperStyle={{ paddingTop: "30px", color: "#E0E7FF", fontWeight: 900, fontSize: "14px" }} />
              <Bar dataKey="dropout" fill="url(#dropoutGradMain)" name="Dropout" radius={[12, 12, 0, 0]} animationDuration={800} filter="url(#shadow-acad-main)" />
              <Bar dataKey="graduate" fill="url(#graduateGradMain)" name="Graduate" radius={[12, 12, 0, 0]} animationDuration={800} filter="url(#shadow-acad-main)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
