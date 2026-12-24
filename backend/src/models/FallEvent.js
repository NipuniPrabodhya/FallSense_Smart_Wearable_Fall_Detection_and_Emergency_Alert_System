import mongoose from "mongoose";

const fallEventSchema = new mongoose.Schema(
  {
    eventId: {
      type: String,
      required: true,
      unique: true,
      immutable: true,
      trim: true,
    },

    deviceId: {
      type: String,
      required: true,
      trim: true,
    },

    peakAcceleration: {
      type: Number,
      required: true,
      min: 0,
      max: 14,
    },

    orientationChange: {
      type: Number,
      required: true,
      min: 0,
      max: 180,
    },

    inactivityDuration: {
      type: Number,
      required: true,
      min: 0,
    },

    minimumAcceleration: {
      type: Number,
      min: 0,
      max: 14,
      default: null,
    },

    source: {
      type: String,
      enum: ["simulation", "device"],
      required: true,
    },

    status: {
      type: String,
      enum: [
        "Active",
        "Acknowledged",
        "Resolved",
        "Cancelled",
      ],
      default: "Active",
    },

    timestamp: {
      type: Date,
      default: Date.now,
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

fallEventSchema.index({
  deviceId: 1,
  timestamp: -1,
});

fallEventSchema.index({
  status: 1,
  timestamp: -1,
});

const FallEvent = mongoose.model(
  "FallEvent",
  fallEventSchema
);

export default FallEvent;