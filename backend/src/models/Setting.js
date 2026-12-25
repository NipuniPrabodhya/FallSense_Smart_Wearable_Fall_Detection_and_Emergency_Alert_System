
import mongoose from "mongoose";

const settingSchema = new mongoose.Schema(
  {
    deviceId: {
      type: String,
      required: true,
      unique: true,
      immutable: true,
      trim: true,
    },

    impactThreshold: {
      type: Number,
      required: true,
      min: 1.5,
      max: 5,
    },

    freeFallThreshold: {
      type: Number,
      required: true,
      min: 0.1,
      max: 0.9,
    },

    orientationThreshold: {
      type: Number,
      required: true,
      min: 20,
      max: 90,
    },

    inactivityDuration: {
      type: Number,
      required: true,
      min: 1,
      max: 15,
    },

    cancellationTimeout: {
      type: Number,
      required: true,
      min: 5,
      max: 60,
    },

    buzzerEnabled: {
      type: Boolean,
      required: true,
    },

    ledEnabled: {
      type: Boolean,
      required: true,
    },

    telegramEnabled: {
      type: Boolean,
      required: true,
    },

    contactName: {
      type: String,
      trim: true,
      maxlength: 100,
      default: "",
    },

    contactPhone: {
      type: String,
      trim: true,
      default: "",
    },

    dashboardInterval: {
      type: Number,
      enum: [500, 1000, 2000, 5000],
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
    collection: "settings",
  }
);

const Setting = mongoose.model(
  "Setting",
  settingSchema
);

export default Setting;