import { useCallback, useState } from "react";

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
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

import StatCard from "../components/StatCard";

import { analyticsApi, DATA_SOURCE } from "../services/api";
import { SOCKET_EVENTS } from "../services/socket";
import { formatMetric } from "../services/dataAdapters";
import { exportAnalytics } from "../services/exportService";
import useResource from "../hooks/useResource";
import ResourceNotice from "../components/ResourceNotice";

const events = [SOCKET_EVENTS.FALL_DETECTED, SOCKET_EVENTS.ALERT_UPDATED];
const statusColors = {
  Active: "#dc2626",
  Acknowledged: "#d97706",
  Resolved: "#0d9488",
  Cancelled: "#94a3b8",
};
const impactLabels = {
  0: "0–<2.5 g",
  2.5: "2.5–<4 g",
  4: "4–<6 g",
  6: "6–<15 g",
  Other: "Other",
};

export default function Analytics() {
  const [period, setPeriod] = useState("7");
  const load = useCallback(() => analyticsApi.getFalls(Number(period)), [period]);
  const resource = useResource(load, { events, interval: 15000 });

  const data = resource.data?.period === Number(period) ? resource.data : null;
  const summary = data?.summary;
  const dailyTrends = data?.dailyTrends || [];

  const statusDistribution = (data?.statusDistribution || []).map((entry) => ({
    name: entry.status,
    value: entry.count,
    color: statusColors[entry.status] || "#64748b",
  }));

  function countStatus(status) {
    return data ? statusDistribution.find((entry) => entry.name === status)?.value || 0 : null;
  }

  const statistics = {
    total: summary?.totalFalls ?? null,
    averageImpact: summary?.averageImpact ?? null,
    highestImpact: summary?.maximumImpact ?? null,
    averageInactivity: summary?.averageInactivity ?? null,
    resolved: countStatus("Resolved"),
    active: countStatus("Active"),
    cancelled: countStatus("Cancelled"),
    resolutionRate: summary?.totalFalls
      ? Math.round(countStatus("Resolved") / summary.totalFalls * 100)
      : null,
  };

  const impactAnalysis = [
    { label: "Average", impact: statistics.averageImpact },
    { label: "Maximum", impact: statistics.highestImpact },
  ].filter((entry) => entry.impact != null);

  const impactDistribution = (data?.impactDistribution || []).map((entry) => ({
    range: impactLabels[entry.range] || String(entry.range),
    events: entry.count,
  }));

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

            <option value="7">
              Last 7 Days
            </option>

            <option value="30">
              Last 30 Days
            </option>
            <option value="90">Last 90 Days</option>
          </select>

          <button
            className="monitor-button primary"
            disabled={!data || Boolean(resource.error)}
            onClick={() =>
              exportAnalytics(data)
            }
          >
            <Download size={16} />
            Export Summary
          </button>

        </div>

      </div>

      {/* Simulation notice */}

      <div className="simulation-notice">
        <Radio size={18} />

        Source: {DATA_SOURCE}. Date ranges include today in Asia/Colombo.
      </div>

      <ResourceNotice resource={resource} />
      {!data && !resource.error && <p>Loading selected period...</p>}

      {/* KPI cards */}

      <div className="stats-grid">

        <StatCard
          title="Total Fall Events"
          value={statistics.total ?? "—"}
          description="Selected reporting period"
          icon={<Activity size={22} />}
          color="teal"
        />

        <StatCard
          title="Average Peak Impact"
          value={
            formatMetric(statistics.averageImpact, 2, "g")
          }
          description="Mean recorded acceleration"
          icon={<Zap size={22} />}
          color="amber"
        />

        <StatCard
          title="Resolution Rate"
          value={statistics.resolutionRate == null ? "—" : `${statistics.resolutionRate}%`}
          description="Resolved events / total events"
          icon={<CheckCircle size={22} />}
          color="teal"
        />

        <StatCard
          title="Cancelled Alerts"
          value={statistics.cancelled ?? "—"}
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
                dataKey="count"
                name="Recorded Events"
                fill="#0d9488"
                radius={[4, 4, 0, 0]}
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
              Average and maximum recorded peak acceleration
            </p>
          </div>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <BarChart data={impactAnalysis}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="label" fontSize={11} />
              <YAxis unit="g" fontSize={11} domain={[0, "auto"]} />
              <Tooltip />
              <Legend />
              <Bar dataKey="impact" name="Peak Impact" fill="#0d9488" />
            </BarChart>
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
                {formatMetric(statistics.highestImpact, 2, "g")}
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
                {formatMetric(statistics.averageInactivity, 1, "s")}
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
                {statistics.resolved ?? "—"}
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
                {statistics.active ?? "—"}
              </strong>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}