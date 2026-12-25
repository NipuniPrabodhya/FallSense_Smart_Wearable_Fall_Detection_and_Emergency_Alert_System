const IMPACT_THRESHOLD = 2.5;

function round(value, digits = 3) {
  return Number(value.toFixed(digits));
}

export function calculateAcceleration(ax, ay, az) {
  return Math.sqrt(ax ** 2 + ay ** 2 + az ** 2);
}

export function calculatePitch(ax, ay, az) {
  return (
    Math.atan2(
      -ax,
      Math.sqrt(ay ** 2 + az ** 2)
    ) *
    (180 / Math.PI)
  );
}

export function calculateRoll(ay, az) {
  return Math.atan2(ay, az) * (180 / Math.PI);
}

export function processMotionData(data) {
  const acceleration = calculateAcceleration(
    data.ax,
    data.ay,
    data.az
  );

  const pitch = calculatePitch(
    data.ax,
    data.ay,
    data.az
  );

  const roll = calculateRoll(
    data.ay,
    data.az
  );

  return {
    acceleration: round(acceleration),
    pitch: round(pitch),
    roll: round(roll),

    status:
      acceleration > IMPACT_THRESHOLD
        ? "Potential Impact"
        : "Normal",
  };
}