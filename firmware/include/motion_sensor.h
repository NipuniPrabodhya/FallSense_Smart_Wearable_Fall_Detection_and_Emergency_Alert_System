#ifndef MOTION_SENSOR_H
#define MOTION_SENSOR_H

struct MotionData {
    float ax;
    float ay;
    float az;

    float gx;
    float gy;
    float gz;

    float temperature;
};

bool initializeMotionSensor();
bool readMotionSensor(MotionData &data);

#endif