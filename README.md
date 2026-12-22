# FallSense – Smart Wearable Fall Detection and Emergency Alert System

![Project Status](https://img.shields.io/badge/Status-In%20Development-orange)
![ESP32](https://img.shields.io/badge/Hardware-ESP32-blue)
![React](https://img.shields.io/badge/Frontend-React-61DAFB)
![PlatformIO](https://img.shields.io/badge/PlatformIO-Embedded%20Development-orange)

## Project Overview

FallSense is a low-cost IoT-based wearable fall detection and emergency alert system designed to identify potential human falls through real-time motion sensor analysis.

The system combines embedded hardware, motion sensing, wireless communication and a web-based monitoring dashboard to support fall event monitoring, emergency alert management and motion data analytics.

Potential applications include elderly care, independent living and industrial worker safety.

## Dashboard Preview

![FallSense Dashboard Overview](images/dashboard-overview.png)

*FallSense monitoring dashboard displaying system statistics, motion sensor visualizations and emergency event summaries using simulated data.*

## Key Features

### Wearable System

- ESP32-based embedded system.
- MPU6050 accelerometer and gyroscope integration.
- Real-time motion sensor data acquisition.
- Threshold-based fall detection algorithm (planned).
- Local buzzer and LED emergency alerts (planned).
- Manual SOS and false alarm cancellation (planned).

### Web-Based Monitoring Dashboard

- System overview with key performance indicators.
- Dynamic accelerometer and gyroscope visualization.
- Acceleration magnitude, pitch and roll monitoring.
- Fall history with search, date filtering and pagination.
- Emergency alert simulation and lifecycle management.
- Fall event analytics and statistical reporting.
- CSV data export.
- Wearable device management and simulated diagnostics.
- Configurable detection thresholds and notification preferences.
- Responsive interface with fixed navigation.
- Route-based lazy loading and performance optimization.

### IoT and Remote Notifications (Planned)

- ESP32 wireless data transmission.
- REST API communication.
- MongoDB data persistence.
- Socket.IO real-time dashboard updates.
- Telegram emergency notifications.
- Hardware-based battery monitoring.

## System Architecture

    MPU6050 Motion Sensor
              |
              v
    ESP32 Wearable Device
              |
              +----> Local Emergency Alerts
              |
              v
        Wi-Fi / REST API
              |
              v
      Node.js + Express.js
              |
              +----> MongoDB Database
              |
              +----> Telegram Notifications
              |
              v
        React Dashboard

The architecture represents the intended final system. Backend services, wireless communication and emergency hardware integration are currently planned.

## Technology Stack

| Category | Technologies |
|---|---|
| Microcontroller | ESP32 DevKit V1 |
| Motion Sensor | MPU6050 |
| Embedded Development | C++, Arduino Framework, PlatformIO |
| Sensor Communication | I2C |
| Frontend | React.js, Vite, JavaScript, CSS |
| Navigation | React Router DOM |
| Data Visualization | Recharts |
| Interface Icons | Lucide React |
| Backend (Planned) | Node.js, Express.js |
| Database (Planned) | MongoDB |
| Communication (Planned) | Wi-Fi, REST API, Socket.IO |
| Notifications (Planned) | Telegram Bot API |
| Version Control | Git, GitHub |

## Dashboard Modules

| Module | Description |
|---|---|
| Overview | System statistics and emergency event summaries |
| Live Monitoring | Dynamic motion sensor visualization |
| Fall History | Historical records, filtering and CSV export |
| Emergency Alerts | Alert acknowledgement, cancellation and resolution |
| Analytics | Fall event trends and statistical analysis |
| Devices | Wearable device information and diagnostics |
| Settings | Detection thresholds and notification preferences |

## Project Structure

    FallSense/
    ├── firmware/
    │   ├── include/
    │   ├── src/
    │   ├── lib/
    │   ├── test/
    │   └── platformio.ini
    ├── frontend/
    │   ├── public/
    │   ├── src/
    │   │   ├── components/
    │   │   ├── layouts/
    │   │   ├── pages/
    │   │   ├── services/
    │   │   ├── data/
    │   │   └── styles/
    │   └── package.json
    ├── backend/          # Planned
    ├── docs/
    ├── images/
    ├── .gitignore
    └── README.md

## Getting Started

### Prerequisites

- Visual Studio Code
- PlatformIO IDE
- Node.js and npm
- Git
- ESP32 DevKit V1
- MPU6050 motion sensor

### Clone the Repository

    git clone https://github.com/NipuniPrabodhya/FallSense_Smart_Wearable_Fall_Detection_and_Emergency_Alert_System.git

    cd FallSense_Smart_Wearable_Fall_Detection_and_Emergency_Alert_System

### Run the Dashboard

    cd frontend
    npm install
    npm run dev

Open http://localhost:5173 in your browser.

### Build and Validate the Frontend

    npm run lint
    npm run build
    npm run preview

### Run the ESP32 Firmware

Navigate to the firmware directory:

    cd firmware

Build and upload the firmware using PlatformIO:

    pio run
    pio run -t upload
    pio device monitor --baud 115200

## Hardware Connections

| MPU6050 | ESP32 |
|---|---|
| VCC | 3.3V |
| GND | GND |
| SDA | GPIO 21 |
| SCL | GPIO 22 |

## Development Progress

- [x] Project initialization
- [x] ESP32 firmware initialization
- [x] MPU6050 sensor integration
- [x] Real-time motion data acquisition
- [x] React dashboard development
- [x] Motion data simulation
- [x] Fall history and analytics interface
- [x] Emergency alert management interface
- [x] Device management interface
- [x] System settings interface
- [x] Frontend performance optimization
- [ ] Backend API development
- [ ] MongoDB integration
- [ ] Fall detection algorithm
- [ ] Local emergency alert hardware
- [ ] ESP32 and dashboard integration
- [ ] Telegram notifications
- [ ] Wearable enclosure and battery integration
- [ ] End-to-end system testing

## Version Control Strategy

The project follows a feature-branch development workflow with meaningful Conventional Commits and pull requests.

- main – Stable project version
- feature/dashboard – Dashboard development
- feature/backend-api – Backend development (planned)
- feature/fall-detection – Fall detection algorithm (planned)
- feature/local-alerts – Local emergency alerts (planned)
- feature/iot-integration – Hardware and software integration (planned)
- feature/telegram-alerts – Remote notifications (planned)

## Documentation

- [Frontend Documentation](frontend/README.md)
- [Dashboard Architecture](docs/dashboard.md)

## Current Limitations

The web dashboard currently operates using simulated sensor readings, device information and emergency event records. Live ESP32 communication, database persistence and automated emergency notifications are under development.

## Disclaimer

FallSense is an experimental wearable technology prototype. It is not a certified medical or emergency monitoring device and should not be relied upon as the sole means of emergency assistance.

## Developer

Nipuni Prabodhya

GitHub: https://github.com/NipuniPrabodhya