import Device from "../models/Device.js";
import FallEvent from "../models/FallEvent.js";
import EmergencyAlert from "../models/EmergencyAlert.js";

const DAY_MS = 24 * 60 * 60 * 1000;
const TIMEZONE = "Asia/Colombo";

const round = (value) =>
    Number(value.toFixed(2));

const badRequest = (message) => {
    const error = new Error(message);
    error.statusCode = 400;
    return error;
};

const createFilter = (source = "device", deviceId) => {
    if (!["device", "simulation"].includes(source)) {
        throw badRequest("Invalid data source.");
    }

    return {
        source,
        ...(deviceId ? { deviceId } : {}),
    };
};

const getDateRange = (days) => {
    const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: TIMEZONE,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }).formatToParts(new Date());

    const get = (type) =>
        parts.find((part) => part.type === type).value;

    const today = `${get("year")}-${get("month")}-${get("day")}`;

    const todayStart = new Date(
        `${today}T00:00:00+05:30`
    );

    return {
        start: new Date(
            todayStart.getTime() - (days - 1) * DAY_MS
        ),
        end: new Date(todayStart.getTime() + DAY_MS),
    };
};


// Overview statistics

export const getOverviewAnalytics = async ({
    source = "device",
    deviceId,
} = {}) => {
    const filter = createFilter(source, deviceId);
    const { start, end } = getDateRange(1);

    const openStatus = {
        $in: ["Active", "Acknowledged"],
    };

    const [
        devices,
        totalFalls,
        todayFalls,
        activeFallAlerts,
        activeSOSAlerts,
        acknowledgedFalls,
        acknowledgedSOS,
        resolvedFalls,
        resolvedSOS,
        totalSOS,
    ] = await Promise.all([
        Device.find(deviceId ? { deviceId } : {}).lean(),

        FallEvent.countDocuments(filter),

        FallEvent.countDocuments({
            ...filter,
            timestamp: { $gte: start, $lt: end },
        }),

        FallEvent.countDocuments({
            ...filter,
            status: "Active",
        }),

        EmergencyAlert.countDocuments({
            ...filter,
            status: "Active",
        }),

        FallEvent.countDocuments({
            ...filter,
            status: "Acknowledged",
        }),

        EmergencyAlert.countDocuments({
            ...filter,
            status: "Acknowledged",
        }),

        FallEvent.countDocuments({
            ...filter,
            status: "Resolved",
        }),

        EmergencyAlert.countDocuments({
            ...filter,
            status: "Resolved",
        }),

        EmergencyAlert.countDocuments(filter),
    ]);

    const now = Date.now();

    const onlineDevices = devices.filter((device) => {
        if (!device.lastSeen) return false;

        const age =
            now - new Date(device.lastSeen).getTime();

        return age >= 0 && age <= 15000;
    }).length;

    const batteryLevels = devices
        .map((device) => device.batteryLevel)
        .filter(Number.isFinite);

    const averageBattery = batteryLevels.length
        ? round(
            batteryLevels.reduce((sum, value) => sum + value, 0)
            / batteryLevels.length
        )
        : null;

    const totalAlerts = totalFalls + totalSOS;
    const resolvedAlerts = resolvedFalls + resolvedSOS;
    const activeAlerts = activeFallAlerts + activeSOSAlerts;
    const acknowledgedAlerts =
        acknowledgedFalls + acknowledgedSOS;

    return {
        source,
        deviceId: deviceId || null,
        timezone: TIMEZONE,

        devices: {
            total: devices.length,
            online: onlineDevices,
            offline: devices.length - onlineDevices,
            averageBattery,
        },

        falls: {
            total: totalFalls,
            today: todayFalls,
        },

        alerts: {
            total: totalAlerts,
            active: activeAlerts,
            acknowledged: acknowledgedAlerts,
            open: activeAlerts + acknowledgedAlerts,
            resolved: resolvedAlerts,

            resolutionRate: totalAlerts
                ? round((resolvedAlerts / totalAlerts) * 100)
                : null,
        },

        generatedAt: new Date(),
    };
};


// Fall analytics

export const getFallAnalytics = async ({
    days = 7,
    source = "device",
    deviceId,
} = {}) => {
    const period = Number(days);

    if (![7, 30, 90].includes(period)) {
        throw badRequest("Days must be 7, 30 or 90.");
    }

    const filter = createFilter(source, deviceId);
    const { start, end } = getDateRange(period);

    const [result] = await FallEvent.aggregate([
        {
            $match: {
                ...filter,
                timestamp: {
                    $gte: start,
                    $lt: end,
                },
            },
        },
        {
            $facet: {
                summary: [
                    {
                        $group: {
                            _id: null,
                            totalFalls: { $sum: 1 },
                            averageImpact: {
                                $avg: "$peakAcceleration",
                            },
                            maximumImpact: {
                                $max: "$peakAcceleration",
                            },
                            averageInactivity: {
                                $avg: "$inactivityDuration",
                            },
                        },
                    },
                ],

                dailyTrends: [
                    {
                        $group: {
                            _id: {
                                $dateToString: {
                                    format: "%Y-%m-%d",
                                    date: "$timestamp",
                                    timezone: TIMEZONE,
                                },
                            },
                            count: { $sum: 1 },
                        },
                    },
                    { $sort: { _id: 1 } },
                ],

                statusDistribution: [
                    {
                        $group: {
                            _id: "$status",
                            count: { $sum: 1 },
                        },
                    },
                ],

                impactDistribution: [
                    {
                        $bucket: {
                            groupBy: "$peakAcceleration",
                            boundaries: [0, 2.5, 4, 6, 15],
                            default: "Other",
                            output: {
                                count: { $sum: 1 },
                            },
                        },
                    },
                ],
            },
        },
    ]);

    const summary = result?.summary?.[0];

    const dailyMap = new Map(
        (result?.dailyTrends || []).map(
            (item) => [item._id, item.count]
        )
    );

    const dailyTrends = Array.from(
        { length: period },
        (_, index) => {
            const timestamp =
                start.getTime() + index * DAY_MS;

            const date = new Date(
                timestamp + 330 * 60 * 1000
            ).toISOString().slice(0, 10);

            return {
                date,
                count: dailyMap.get(date) || 0,
            };
        }
    );

    return {
        source,
        deviceId: deviceId || null,
        timezone: TIMEZONE,
        period,

        summary: {
            totalFalls: summary?.totalFalls || 0,

            averageImpact: summary?.averageImpact != null
                ? round(summary.averageImpact)
                : null,

            maximumImpact: summary?.maximumImpact ?? null,

            averageInactivity: summary?.averageInactivity != null
                ? round(summary.averageInactivity)
                : null,
        },

        dailyTrends,

        statusDistribution:
            (result?.statusDistribution || []).map(
                (item) => ({
                    status: item._id,
                    count: item.count,
                })
            ),

        impactDistribution:
            (result?.impactDistribution || []).map(
                (item) => ({
                    range: item._id,
                    count: item.count,
                })
            ),
    };
};