import { useState } from "react";

import {
  History,
  BellRing,
  CheckCircle,
  XCircle,
  Search,
  Download,
  FilterX,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import StatCard from "../components/StatCard";
import { fallApi, DATA_SOURCE } from "../services/api";
import { SOCKET_EVENTS } from "../services/socket";
import { adaptFall, loadRecords } from "../services/dataAdapters";
import useResource from "../hooks/useResource";
import ResourceNotice from "../components/ResourceNotice";
import { exportFallHistory } from "../services/exportService";

const PAGE_SIZE = 5;
const events = [SOCKET_EVENTS.FALL_DETECTED, SOCKET_EVENTS.ALERT_UPDATED];

async function loadHistory() {
  const result = await loadRecords(fallApi.getAll, "events");
  return {
    ...result,
    records: result.records.map(adaptFall),
  };
}

export default function FallHistory() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [page, setPage] = useState(1);

  const resource = useResource(loadHistory, { events, interval: 15000 });
  const fallHistoryData = resource.data?.records || [];

  const totalEvents = fallHistoryData.length;

  const activeEvents = fallHistoryData.filter(
    (event) => event.status === "Active"
  ).length;

  const resolvedEvents = fallHistoryData.filter(
    (event) => event.status === "Resolved"
  ).length;

  const cancelledEvents = fallHistoryData.filter(
    (event) => event.status === "Cancelled"
  ).length;

  const invalidDateRange =
    startDate && endDate && startDate > endDate;

  const filteredEvents = fallHistoryData.filter((event) => {
    const query = search.trim().toLowerCase();

    const matchesSearch = [
      event.id,
      event.device,
      event.date,
      event.time,
      event.status,
    ].some((value) =>
      value.toLowerCase().includes(query)
    );

    const matchesStatus =
      status === "All" || event.status === status;

    const matchesStartDate =
      !startDate || event.date >= startDate;

    const matchesEndDate =
      !endDate || event.date <= endDate;

    return (
      !invalidDateRange &&
      matchesSearch &&
      matchesStatus &&
      matchesStartDate &&
      matchesEndDate
    );
  });

  const totalPages = Math.max(
    1,
    Math.ceil(filteredEvents.length / PAGE_SIZE)
  );

  const currentPage = Math.min(page, totalPages);

  const startIndex =
    (currentPage - 1) * PAGE_SIZE;

  const displayedEvents = filteredEvents.slice(
    startIndex,
    startIndex + PAGE_SIZE
  );

  function clearFilters() {
    setSearch("");
    setStatus("All");
    setStartDate("");
    setEndDate("");
    setPage(1);
  }

  return (
    <section className="page-container">

      {/* Page heading */}

      <div className="monitoring-heading">
        <div className="page-heading">
          <h2>Fall History</h2>
          <p>
            Review, filter and analyse recorded
            fall detection events.
          </p>
        </div>

        <button
          className="monitor-button primary"
          onClick={() => exportFallHistory(filteredEvents)}
          disabled={filteredEvents.length === 0}
        >
          <Download size={16} />
          Export CSV
        </button>
      </div>

      {/* Summary cards */}

      <div className="stats-grid">

        <StatCard
          title="Total Fall Events"
          value={resource.data ? totalEvents : "—"}
          description="Loaded potential fall events"
          icon={<History size={22} />}
          color="teal"
        />

        <StatCard
          title="Active Alerts"
          value={resource.data ? activeEvents : "—"}
          description="Awaiting attention"
          icon={<BellRing size={22} />}
          color="red"
        />

        <StatCard
          title="Resolved Events"
          value={resource.data ? resolvedEvents : "—"}
          description="Handled fall alerts"
          icon={<CheckCircle size={22} />}
          color="teal"
        />

        <StatCard
          title="Cancelled Events"
          value={resource.data ? cancelledEvents : "—"}
          description="User-cancelled alerts"
          icon={<XCircle size={22} />}
          color="amber"
        />

      </div>

      {/* Fall history panel */}

      <div className="dashboard-panel">

        <div className="panel-heading">
          <h3>Fall Event Records</h3>
          <p>
            Recorded fall events · {DATA_SOURCE} source
          </p>
        </div>

        <ResourceNotice resource={resource} />
        {resource.data?.limited && <p>Latest 1,000 records only. Filters and counts apply to loaded records.</p>}

        {/* Filters */}

        <div className="history-filters">

          <div className="filter-group">
            <label htmlFor="history-search">
              Search Records
            </label>

            <div className="search-field">
              <Search size={17} />

              <input
                id="history-search"
                type="search"
                placeholder="Search event or device..."
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
              />
            </div>
          </div>

          <div className="filter-group">
            <label htmlFor="history-status">
              Status
            </label>

            <select
              id="history-status"
              value={status}
              onChange={(event) => {
                setStatus(event.target.value);
                setPage(1);
              }}
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Acknowledged">Acknowledged</option>
              <option value="Resolved">Resolved</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="start-date">
              From Date
            </label>

            <input
              id="start-date"
              type="date"
              value={startDate}
              onChange={(event) => {
                setStartDate(event.target.value);
                setPage(1);
              }}
            />
          </div>

          <div className="filter-group">
            <label htmlFor="end-date">
              To Date
            </label>

            <input
              id="end-date"
              type="date"
              min={startDate || undefined}
              value={endDate}
              onChange={(event) => {
                setEndDate(event.target.value);
                setPage(1);
              }}
            />
          </div>

          <button
            className="monitor-button secondary"
            onClick={clearFilters}
          >
            <FilterX size={16} />
            Clear
          </button>

        </div>

        {invalidDateRange && (
          <p className="filter-error" role="alert">
            The end date must be on or after
            the start date.
          </p>
        )}

        {/* Records table */}

        <div className="table-wrapper">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Event ID</th>
                <th>Device</th>
                <th>Date & Time</th>
                <th>Peak Impact</th>
                <th>Orientation</th>
                <th>Inactivity</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {displayedEvents.map((event) => (
                <tr key={event.id}>

                  <td className="event-id">
                    {event.id}
                  </td>

                  <td>{event.device}</td>

                  <td>
                    <div className="table-date">
                      <span>{event.date}</span>
                      <small>{event.time}</small>
                    </div>
                  </td>

                  <td>
                    {event.acceleration.toFixed(2)} g
                  </td>

                  <td>{event.orientation}°</td>

                  <td>{event.inactivity} s</td>

                  <td>
                    <span
                      className={
                        `status-badge ${event.status.toLowerCase()}`
                      }
                    >
                      {event.status}
                    </span>
                  </td>

                </tr>
              ))}

              {displayedEvents.length === 0 && (
                <tr>
                  <td colSpan={7}>
                    <div className="empty-state">
                      <History size={34} />

                      <h3>No matching records</h3>

                      <p>
                        Try changing your search or filters.
                      </p>
                    </div>
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>

        {/* Pagination */}

        <div className="table-pagination">

          <p>
            Showing{" "}
            {filteredEvents.length === 0
              ? 0
              : startIndex + 1}
            {" - "}
            {Math.min(
              startIndex + PAGE_SIZE,
              filteredEvents.length
            )}
            {" of "}
            {filteredEvents.length} records
          </p>

          <div className="pagination-controls">

            <button
              className="pagination-button"
              disabled={currentPage === 1}
              onClick={() =>
                setPage(currentPage - 1)
              }
              aria-label="Previous page"
            >
              <ChevronLeft size={18} />
            </button>

            <span>
              Page {currentPage} of {totalPages}
            </span>

            <button
              className="pagination-button"
              disabled={currentPage === totalPages}
              onClick={() =>
                setPage(currentPage + 1)
              }
              aria-label="Next page"
            >
              <ChevronRight size={18} />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}