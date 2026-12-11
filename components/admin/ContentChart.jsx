"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const chartColors = ["#1e40af", "#16a34a", "#3b82f6", "#b7791f", "#0f766e"];

const tooltipStyle = {
  border: "1px solid #dbe4ec",
  borderRadius: "12px",
  boxShadow: "0 8px 24px rgba(15, 23, 42, 0.1)",
};

function ChartEmptyState() {
  return (
    <div className="flex h-full items-center justify-center rounded-xl bg-slate-50 px-6 text-center text-sm text-slate-600">
      Belum ada data untuk ditampilkan.
    </div>
  );
}

export default function ContentChart({ monthlyData, contentDistribution }) {
  const totalContent = contentDistribution.reduce(
    (total, item) => total + item.value,
    0,
  );
  const hasMonthlyData = monthlyData.some((item) => item.jumlah > 0);

  return (
    <div className="grid min-w-0 gap-5 xl:grid-cols-2">
      <section
        aria-labelledby="content-distribution-title"
        className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"
      >
        <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2
              id="content-distribution-title"
              className="text-base font-semibold text-slate-900 sm:text-lg"
            >
              Sebaran konten
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Jumlah data di setiap kategori
            </p>
          </div>
          <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-800">
            {totalContent} total
          </span>
        </div>

        <div className="h-[300px] min-w-0">
          {totalContent === 0 ? (
            <ChartEmptyState />
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart accessibilityLayer>
                <Pie
                  data={contentDistribution}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="44%"
                  innerRadius="48%"
                  outerRadius="70%"
                  paddingAngle={3}
                  stroke="#ffffff"
                  strokeWidth={2}
                >
                  {contentDistribution.map((item, index) => (
                    <Cell
                      key={item.name}
                      fill={chartColors[index % chartColors.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => [`${value} data`, "Jumlah"]}
                  contentStyle={tooltipStyle}
                />
                <Legend
                  verticalAlign="bottom"
                  height={48}
                  iconType="circle"
                  iconSize={8}
                  wrapperStyle={{ fontSize: "13px", color: "#475569" }}
                />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
        <ul className="sr-only">
          {contentDistribution.map((item) => (
            <li key={item.name}>
              {item.name}: {item.value}
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="monthly-content-title"
        className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"
      >
        <div className="mb-3">
          <h2
            id="monthly-content-title"
            className="text-base font-semibold text-slate-900 sm:text-lg"
          >
            Aktivitas konten
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Konten dibuat per bulan dalam 7 bulan terakhir
          </p>
        </div>

        <div className="h-[300px] min-w-0">
          {!hasMonthlyData ? (
            <ChartEmptyState />
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={monthlyData}
                accessibilityLayer
                margin={{ top: 12, right: 8, left: -20, bottom: 4 }}
              >
                <CartesianGrid
                  vertical={false}
                  stroke="#e2e8f0"
                  strokeDasharray="4 4"
                />
                <XAxis
                  dataKey="bulan"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 13, fill: "#64748b" }}
                  tickMargin={10}
                  minTickGap={8}
                />
                <YAxis
                  allowDecimals={false}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 13, fill: "#64748b" }}
                />
                <Tooltip
                  cursor={{ fill: "#f1f5f9" }}
                  formatter={(value) => [`${value} konten`, "Jumlah"]}
                  contentStyle={tooltipStyle}
                />
                <Bar
                  dataKey="jumlah"
                  name="Konten dibuat"
                  fill="#1e40af"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={40}
                />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
        <ul className="sr-only">
          {monthlyData.map((item) => (
            <li key={item.bulan}>
              {item.bulan}: {item.jumlah} konten dibuat
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
