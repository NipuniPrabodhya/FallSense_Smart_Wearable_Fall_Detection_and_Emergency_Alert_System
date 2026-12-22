const GRAVITY = 9.80665;

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function round(value, digits = 2) {
  return Number(value.toFixed(digits));
}

export function generateMotionData(mode = "normal") {
  let ax;
  let ay;
  let az;
  let gx;
  let gy;
  let gz;

  if (mode === "impact") {
    ax = randomBetween(18, 25);
    ay = randomBetween(15, 22);
    az = randomBetween(12, 20);

    gx = randomBetween(-150, 150);
    gy = randomBetween(-150, 150);
    gz = randomBetween(-150, 150);
  } else {
    ax = randomBetween(-1.5, 1.5);
    ay = randomBetween(-1.5, 1.5);
    az = randomBetween(9.4, 10.2);

    gx = randomBetween(-5, 5);
    gy = randomBetween(-5, 5);
    gz = randomBetween(-5, 5);
  }

  const acceleration =
    Math.sqrt(ax ** 2 + ay ** 2 + az ** 2) / GRAVITY;

  const pitch =
    Math.atan2(-ax, Math.sqrt(ay ** 2 + az ** 2)) *
    (180 / Math.PI);

  const roll =
    Math.atan2(ay, az) * (180 / Math.PI);

  return {
    timestamp: Date.now(),
    time: new Date().toLocaleTimeString("en-GB"),

    ax: round(ax / GRAVITY),
    ay: round(ay / GRAVITY),
    az: round(az / GRAVITY),

    gx: round(gx),
    gy: round(gy),
    gz: round(gz),

    acceleration: round(acceleration),
    pitch: round(pitch),
    roll: round(roll),

    status:
      acceleration > 2.5
        ? "Potential Impact"
        : "Normal",
  };
}