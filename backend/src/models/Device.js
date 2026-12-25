import mongoose from "mongoose";

const deviceSchema = new mongoose.Schema(
  {
    deviceId: {
      type: String,
      required: true,
      unique: true,
      immutable: true,
      trim: true,
      match: /^[A-Za-z0-9_-]{3,64}$/,
    },

    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    microcontroller: {
      type: String,
      default: "ESP32 DevKit V1",
    },

    sensor: {
      type: String,
      default: "MPU6050",
    },

    firmwareVersion: {
      type: String,
      required: true,
      trim: true,
      maxlength: 32,
    },

    batteryLevel: {
      type: Number,
      min: 0,
      max: 100,
      default: null,
    },

    communication: {
      type: String,
      default: "Wi-Fi",
    },

    samplingTarget: {
      type: Number,
      default: 100,
      min: 1,
      max: 1000,
    },

    lastSeen: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

const Device = mongoose.model("Device", deviceSchema);

export default Device;