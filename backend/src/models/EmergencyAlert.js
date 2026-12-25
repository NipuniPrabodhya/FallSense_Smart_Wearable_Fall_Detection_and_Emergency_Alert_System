import mongoose from "mongoose";

const emergencyAlertSchema = new mongoose.Schema(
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

    type: {
      type: String,
      enum: ["Manual SOS"],
      default: "Manual SOS",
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
      required: true,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

emergencyAlertSchema.index({
  deviceId: 1,
  timestamp: -1,
});

emergencyAlertSchema.index({
  status: 1,
  timestamp: -1,
});

const EmergencyAlert = mongoose.model(
  "EmergencyAlert",
  emergencyAlertSchema
);

export default EmergencyAlert;