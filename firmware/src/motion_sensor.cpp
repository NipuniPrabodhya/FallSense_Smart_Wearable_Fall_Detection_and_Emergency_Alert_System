#include <Arduino.h>
#include <Wire.h>
#include <Adafruit_MPU6050.h>
#include <Adafruit_Sensor.h>

#include "config.h"
#include "motion_sensor.h"

static Adafruit_MPU6050 mpu;

bool initializeMotionSensor() {
    Wire.begin(SDA_PIN, SCL_PIN);

    if (!mpu.begin(MPU6050_ADDRESS, &Wire)) {
        return false;
    }

    mpu.setAccelerometerRange(MPU6050_RANGE_8_G);
    mpu.setGyroRange(MPU6050_RANGE_500_DEG);
    mpu.setFilterBandwidth(MPU6050_BAND_44_HZ);

    return true;
}

bool readMotionSensor(MotionData &data) {
    sensors_event_t accel, gyro, temp;

    if (!mpu.getEvent(&accel, &gyro, &temp)) {
        return false;
    }

    data.ax = accel.acceleration.x;
    data.ay = accel.acceleration.y;
    data.az = accel.acceleration.z;

    data.gx = gyro.gyro.x;
    data.gy = gyro.gyro.y;
    data.gz = gyro.gyro.z;

    data.temperature = temp.temperature;

    return true;
}