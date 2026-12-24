import mongoose from "mongoose";

const motionReadingSchema = new mongoose.Schema(
  {
    deviceId: {
      type: String,
      required: true,
      trim: true,
    },

    ax: { type: Number, required: true },
    ay: { type: Number, required: true },
    az: { type: Number, required: true },

    gx: { type: Number, required: true },
    gy: { type: Number, required: true },
    gz: { type: Number, required: true },

    acceleration: {
      type: Number,
      required: true,
      min: 0,
    },

    pitch: {
      type: Number,
      required: true,
    },

    roll: {
      type: Number,
      required: true,
    },

    temperature: {
      type: Number,
      default: null,
    },

    status: {
      type: String,
      enum: ["Normal", "Potential Impact"],
      required: true,
    },

    timestamp: {
      type: Date,
      default: Date.now,
      required: true,
    },
  },
  {
    versionKey: false,
  }
);

// Optimize latest reading and history queries
motionReadingSchema.index({
  deviceId: 1,
  timestamp: -1,
});

// Automatically expire telemetry after 24 hours
motionReadingSchema.index(
  { timestamp: 1 },
  { expireAfterSeconds: 86400 }
);

const MotionReading = mongoose.model(
  "MotionReading",
  motionReadingSchema
);

export default MotionReading;