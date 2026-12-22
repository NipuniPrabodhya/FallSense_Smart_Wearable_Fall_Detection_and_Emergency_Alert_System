import { useState } from "react";

import {
  Activity,
  Zap,
  CheckCircle,
  XCircle,
  TrendingUp,
  Clock,
  Download,
  Radio,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
} from "recharts";

import StatCard from "../components/StatCard";

import { fallHistoryData } from "../data/mockData";

import {
  filterEventsByPeriod,
  calculateAnalytics,
  getDailyTrends,
  getStatusDistribution,
  getImpactAnalysis,
  getImpactDistribution,
} from "../services/analyticsService";

import {
  exportFallHistory,
} from "../services/exportService";

export default function Analytics() {
  const [period, setPeriod] = useState("7");

  const records = filterEventsByPeriod(
    fallHistoryData,
    Number(period)
  );

  const statistics = calculateAnalytics(records);

  const dailyTrends = getDailyTrends(records);

  const statusDistribution =
    getStatusDistribution(records);

  const impactAnalysis =
    getImpactAnalysis(records);

  const impactDistribution =
    getImpactDistribution(records);

  return (
    <section className="page-container">

      {/* Page heading */}

      <div className="monitoring-heading">

        <div className="page-heading">
          <h2>Analytics</h2>

          <p>
            Analyse fall detection patterns,
            motion events and alert statistics.
          </p>
        </div>

        <div className="analytics-actions">

          <select
            className="analytics-period"
            aria-label="Analytics period"
            value={period}
            onChange={(event) =>
              setPeriod(event.target.value)
            }
          >
            <option value="3">
              Last 3 Days
            </option>

            <option value="7">
              Last 7 Days
            </option>

            <option value="30">
              Last 30 Days
            </option>
          </select>

          <button
            className="monitor-button primary"
            disabled={records.length === 0}
            onClick={() =>
              exportFallHistory(records)
            }
          >
            <Download size={16} />
            Export Data
          </button>

        </div>

      </div>

      {/* Simulation notice */}

      <div className="simulation-notice">
        <Radio size={18} />

        Analytics are based on simulated fall
        records. Date ranges are relative to
        the latest recorded event.
      </div>

      {/* KPI cards */}

      <div className="stats-grid">

        <StatCard
          title="Total Fall Events"
          value={statistics.total}
          description="Selected reporting period"
          icon={<Activity size={22} />}
          color="teal"
        />

        <StatCard
          title="Average Peak Impact"
          value={
            `${statistics.averageImpact.toFixed(2)} g`
          }
          description="Mean recorded acceleration"
          icon={<Zap size={22} />}
          color="amber"
        />

        <StatCard
          title="Resolution Rate"
          value={`${statistics.resolutionRate}%`}
          description="Resolved events / total events"
          icon={<CheckCircle size={22} />}
          color="teal"
        />

        <StatCard
          title="Cancelled Alerts"
          value={statistics.cancelled}
          description="Dismissed fall alerts"
          icon={<XCircle size={22} />}
          color="blue"
        />

      </div>

      {/* Daily trends and distribution */}

      <div className="charts-grid">

        <div className="dashboard-panel">

          <div className="panel-heading">
            <h3>Fall Event Trends</h3>

            <p>
              Daily distribution of recorded events
            </p>
          </div>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <BarChart data={dailyTrends}>

              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#e2e8f0"
              />

              <XAxis
                dataKey="date"
                fontSize={10}
                tickFormatter={(value) =>
                  value.slice(5)
                }
              />

              <YAxis
                allowDecimals={false}
                fontSize={11}
              />

              <Tooltip />
              <Legend />

              <Bar
                dataKey="resolved"
                name="Resolved"
                stackId="events"
                fill="#0d9488"
              />

              <Bar
                dataKey="cancelled"
                name="Cancelled"
                stackId="events"
                fill="#94a3b8"
              />

              <Bar
                dataKey="active"
                name="Active"
                stackId="events"
                fill="#dc2626"
              />

            </BarChart>
          </ResponsiveContainer>

        </div>

        <div className="dashboard-panel">

          <div className="panel-heading">
            <h3>Alert Status Distribution</h3>

            <p>
              Breakdown of fall event statuses
            </p>
          </div>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <PieChart>

              <Pie
                data={statusDistribution}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="45%"
                innerRadius="48%"
                outerRadius="75%"
                paddingAngle={3}
              >
                {statusDistribution.map(
                  (entry) => (
                    <Cell
                      key={entry.name}
                      fill={entry.color}
                    />
                  )
                )}
              </Pie>

              <Tooltip />
              <Legend />

            </PieChart>
          </ResponsiveContainer>

        </div>

      </div>

      {/* Impact charts */}

      <div className="charts-grid">

        <div className="dashboard-panel">

          <div className="panel-heading">
            <h3>Peak Impact Analysis</h3>

            <p>
              Acceleration magnitude by fall event
            </p>
          </div>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <LineChart data={impactAnalysis}>

              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#e2e8f0"
              />

              <XAxis
                dataKey="event"
                fontSize={10}
              />

              <YAxis
                unit="g"
                fontSize={11}
                domain={[0, "auto"]}
              />

              <Tooltip />
              <Legend />

              <ReferenceLine
                y={2.5}
                stroke="#dc2626"
                strokeDasharray="5 5"
                label={{
                  value: "Impact threshold",
                  position: "insideTopRight",
                  fontSize: 10,
                  fill: "#dc2626",
                }}
              />

              <Line
                type="linear"
                dataKey="impact"
                name="Peak Impact"
                stroke="#0d9488"
                strokeWidth={2}
                dot={{ r: 4 }}
              />

            </LineChart>
          </ResponsiveContainer>

        </div>

        <div className="dashboard-panel">

          <div className="panel-heading">
            <h3>Impact Distribution</h3>

            <p>
              Events grouped by acceleration range
            </p>
          </div>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <BarChart data={impactDistribution}>

              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#e2e8f0"
              />

              <XAxis
                dataKey="range"
                fontSize={10}
              />

              <YAxis
                allowDecimals={false}
                fontSize={11}
              />

              <Tooltip />

              <Bar
                dataKey="events"
                name="Fall Events"
                fill="#2563eb"
                radius={[5, 5, 0, 0]}
              />

            </BarChart>
          </ResponsiveContainer>

        </div>

      </div>

      {/* Additional statistics */}

      <div className="dashboard-panel">

        <div className="panel-heading">
          <h3>Additional Statistics</h3>

          <p>
            Motion and emergency response summary
          </p>
        </div>

        <div className="analytics-summary-grid">

          <div className="analytics-summary-item">

            <div className="analytics-summary-icon">
              <TrendingUp size={22} />
            </div>

            <div>
              <span>Highest Peak Impact</span>

              <strong>
                {statistics.highestImpact.toFixed(2)} g
              </strong>
            </div>

          </div>

          <div className="analytics-summary-item">

            <div className="analytics-summary-icon">
              <Clock size={22} />
            </div>

            <div>
              <span>Average Inactivity</span>

              <strong>
                {statistics.averageInactivity.toFixed(1)} s
              </strong>
            </div>

          </div>

          <div className="analytics-summary-item">

            <div className="analytics-summary-icon">
              <CheckCircle size={22} />
            </div>

            <div>
              <span>Resolved Events</span>

              <strong>
                {statistics.resolved}
              </strong>
            </div>

          </div>

          <div className="analytics-summary-item">

            <div className="analytics-summary-icon">
              <Activity size={22} />
            </div>

            <div>
              <span>Active Events</span>

              <strong>
                {statistics.active}
              </strong>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}