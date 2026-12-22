const STORAGE_KEY = "fallsense-settings";

export const defaultSettings = {
  impactThreshold: 2.5,
  freeFallThreshold: 0.5,
  orientationThreshold: 45,
  inactivityDuration: 5,
  cancellationTimeout: 15,

  buzzerEnabled: true,
  ledEnabled: true,
  telegramEnabled: false,

  contactName: "",
  contactPhone: "",

  dashboardInterval: 1000,
};

export function loadSettings() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      return { ...defaultSettings };
    }

    const settings = {
      ...defaultSettings,
      ...JSON.parse(saved),
    };

    if (Object.keys(validateSettings(settings)).length) {
      return { ...defaultSettings };
    }

    return settings;
  } catch {
    return { ...defaultSettings };
  }
}

export function saveSettings(settings) {
  const errors = validateSettings(settings);

  if (Object.keys(errors).length > 0) {
    return false;
  }

  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(settings)
    );

    return true;
  } catch {
    return false;
  }
}

export function validateSettings(settings) {
  const errors = {};

  const ranges = {
    impactThreshold: [1.5, 5],
    freeFallThreshold: [0.1, 0.9],
    orientationThreshold: [20, 90],
    inactivityDuration: [1, 15],
    cancellationTimeout: [5, 60],
    dashboardInterval: [500, 5000],
  };

  Object.entries(ranges).forEach(([key, range]) => {
    const [min, max] = range;
    const value = settings[key];

    if (
      typeof value !== "number" ||
      !Number.isFinite(value) ||
      value < min ||
      value > max
    ) {
      errors[key] = `Value must be between ${min} and ${max}.`;
    }
  });

  [
    "buzzerEnabled",
    "ledEnabled",
    "telegramEnabled",
  ].forEach((key) => {
    if (typeof settings[key] !== "boolean") {
      errors[key] = "Invalid notification preference.";
    }
  });

  if (typeof settings.contactName !== "string") {
    errors.contactName = "Invalid contact name.";
  } else if (
    settings.contactPhone &&
    !settings.contactName.trim()
  ) {
    errors.contactName = "Enter the emergency contact name.";
  }

  if (typeof settings.contactPhone !== "string") {
    errors.contactPhone = "Invalid phone number.";
  } else if (
    settings.contactPhone &&
    !/^\+?[0-9]{7,15}$/.test(
      settings.contactPhone.replace(/[\s-]/g, "")
    )
  ) {
    errors.contactPhone = "Enter a valid phone number.";
  }

  return errors;
}