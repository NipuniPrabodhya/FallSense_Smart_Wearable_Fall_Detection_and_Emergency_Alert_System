# FallSense – Monitoring Dashboard

The FallSense monitoring dashboard is a responsive web application designed to monitor wearable devices, visualize motion sensor data, analyse potential fall events and manage emergency alerts.

## Features

- System overview with key performance indicators.
- Dynamic accelerometer and gyroscope visualization.
- Acceleration magnitude and body orientation monitoring.
- Searchable fall history with date and status filters.
- Record pagination and CSV export.
- Emergency alert simulation and status management.
- Fall event analytics and statistical reporting.
- Wearable device management and simulated diagnostics.
- Configurable detection thresholds and notification preferences.
- Browser-based configuration persistence.
- Responsive desktop and mobile interfaces.
- Route-based lazy loading and code splitting.

## Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Development and build tooling |
| React Router DOM | Application navigation |
| Recharts | Data visualization |
| Lucide React | Interface icons |
| JavaScript | Application logic |
| CSS | Responsive interface styling |
| Axios | Planned REST API communication |
| Socket.IO Client | Planned real-time communication |
| ESLint | Code quality validation |

## Installation and Setup

Navigate to the frontend directory and install dependencies:

    cd frontend
    npm install

Start the development server:

    npm run dev

Open http://localhost:5173 in your browser.

## Build and Validation

Run ESLint validation:

    npm run lint

Generate a production build:

    npm run build

Preview the production build:

    npm run preview

## Dashboard Modules

| Module | Function |
|---|---|
| Overview | System statistics and emergency event summary |
| Live Monitoring | Dynamic motion sensor visualization |
| Fall History | Historical event records and CSV export |
| Emergency Alerts | Alert simulation and lifecycle management |
| Analytics | Statistical analysis and reporting |
| Devices | Device information and diagnostics |
| Settings | Detection configuration and notification preferences |

## Project Structure

    frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   ├── layouts/
    │   ├── pages/
    │   ├── services/
    │   ├── data/
    │   ├── styles/
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── package.json
    └── vite.config.js

## Development Status

The dashboard currently operates in simulation mode. Sensor readings, device connectivity, battery measurements and emergency records are demonstration data.

Backend integration, MongoDB persistence, ESP32 communication and remote emergency notifications will be implemented in subsequent development phases.

## Disclaimer

FallSense is an experimental wearable technology prototype. It is not a certified medical or emergency monitoring device.