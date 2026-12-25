import test from "node:test";
import assert from "node:assert/strict";
import {
  adaptMotion,
  adaptFall,
  formatMetric,
  localDate,
  loadRecords,
} from "../src/services/dataAdapters.js";
import { defaultSettings, validateSettings } from "../src/services/settingsService.js";

test("motion magnitude uses three acceleration axes if not provided", () => {
  const reading = adaptMotion({
    timestamp: "2026-12-24T10:00:00Z",
    ax: 3,
    ay: 4,
    az: 0,
  });

  assert.equal(reading.acceleration, 5);
});

test("missing motion or battery values are not displayed as zero", () => {
  assert.equal(adaptMotion({ timestamp: "2026-12-24T10:00:00Z" }).acceleration, null);
  assert.equal(formatMetric(null, 2, "g"), "—");
});

test("fall records retain their source and local calendar date", () => {
  const reading = adaptFall({
    eventId: "SIM-01",
    deviceId: "FallSense-001",
    timestamp: "2026-12-24T20:00:00Z",
    peakAcceleration: 3.85,
    orientationChange: 55,
    inactivityDuration: 5,
    source: "simulation",
    status: "Active",
  });

  assert.equal(reading.date, "2026-12-25");
  assert.equal(reading.source, "simulation");
  assert.equal(localDate("2026-12-24T20:00:00Z"), "2026-12-25");
});

test("record loader retains pagination and reports a capped result", async () => {
  const getPage = async ({ page }) => ({
    events: [{ id: page }],
    pagination: { totalPages: 3 },
  });

  const data = await loadRecords(getPage, "events", 2);

  assert.deepEqual(data.records, [{ id: 1 }, { id: 2 }]);
  assert.equal(data.limited, true);
});

test("record loader rejects unexpected API response shapes", async () => {
  await assert.rejects(loadRecords(async () => ({}), "events"), /Unexpected response/);
});

test("default settings are valid; invalid local warning configuration is rejected", () => {
  assert.deepEqual(validateSettings(defaultSettings), {});
  const errors = validateSettings({
    ...defaultSettings,
    buzzerEnabled: false,
    ledEnabled: false,
  });
  assert.ok(errors.buzzerEnabled);
});
