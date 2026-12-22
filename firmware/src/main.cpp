#include <Arduino.h>
#include "config.h"
#include "motion_sensor.h"

MotionData motion;

void setup() {
    Serial.begin(SERIAL_BAUD_RATE);
    delay(1000);

    Serial.println("==============================");
    Serial.println("FallSense Wearable System");

    Serial.print("Device ID: ");
    Serial.println(DEVICE_NAME);

    Serial.print("Firmware Version: ");
    Serial.println(FIRMWARE_VERSION);
    Serial.println("==============================");

    Serial.println("[INFO] Initializing MPU6050...");

    if (!initializeMotionSensor()) {
        Serial.println("[ERROR] MPU6050 not detected!");

        while (true) {
            delay(1000);
        }
    }

    Serial.println("[SUCCESS] MPU6050 initialized.");
    Serial.println("==============================");
}

void loop() {
    if (!readMotionSensor(motion)) {
        Serial.println("[ERROR] Sensor reading failed.");
        delay(500);
        return;
    }

    Serial.printf(
        "Accel: X=%.2f Y=%.2f Z=%.2f m/s^2\n",
        motion.ax, motion.ay, motion.az
    );

    Serial.printf(
        "Gyro:  X=%.2f Y=%.2f Z=%.2f rad/s\n",
        motion.gx, motion.gy, motion.gz
    );

    Serial.printf(
        "Temperature: %.2f C\n",
        motion.temperature
    );

    Serial.println("------------------------------");

    delay(500);
}