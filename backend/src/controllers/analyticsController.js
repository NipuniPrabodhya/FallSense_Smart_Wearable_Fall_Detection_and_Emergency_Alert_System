import {
    getOverviewAnalytics,
    getFallAnalytics,
} from "../services/analyticsService.js";


export const getOverview = async (req, res, next) => {
    try {
        const { source, deviceId } = req.query;

        const data = await getOverviewAnalytics({
            source,
            deviceId,
        });

        return res.status(200).json({
            success: true,
            message: "Overview analytics retrieved successfully.",
            data,
        });

    } catch (error) {
        next(error);
    }
};


export const getFalls = async (req, res, next) => {
    try {
        const { days, source, deviceId } = req.query;

        const data = await getFallAnalytics({
            days,
            source,
            deviceId,
        });

        return res.status(200).json({
            success: true,
            message: "Fall analytics retrieved successfully.",
            data,
        });

    } catch (error) {
        next(error);
    }
};