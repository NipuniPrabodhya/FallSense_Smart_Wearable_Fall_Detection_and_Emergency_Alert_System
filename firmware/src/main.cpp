#include <Arduino.h>

#define DEVICE_NAME "FallSense-001"
#define FIRMWARE_VERSION "0.1.0"

void setup() {
    Serial.begin(115200);
    delay(1000);

    Serial.println("================================");
    Serial.println("FallSense Wearable System");
    Serial.println("================================");

    Serial.print("Device ID: ");
    Serial.println(DEVICE_NAME);

    Serial.print("Firmware Version: ");
    Serial.println(FIRMWARE_VERSION);

    Serial.println("System Status: Initialized");
    Serial.println("================================");
}

void loop() {
    Serial.println("[INFO] FallSense system running...");
    delay(2000);
}