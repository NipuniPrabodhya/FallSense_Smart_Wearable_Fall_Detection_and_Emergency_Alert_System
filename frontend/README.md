# FallSense Frontend

React and Vite monitoring dashboard for the FallSense wearable fall detection prototype.

- Overview, live motion monitoring, fall history, emergency alerts, analytics, device management and system settings.
- Axios REST API integration and shared Socket.IO connection with polling fallback.
- Recharts visualizations, source-labelled CSV export and persistent device settings.
- Explicit simulated-event mode and honest unknown telemetry values.

See [INTEGRATION_GUIDE.md](INTEGRATION_GUIDE.md) for configuration, Windows setup, verification and the Git commit sequence.

This frontend requires the existing FallSense backend. It is a development prototype; external emergency notification delivery and physical wearable validation are pending.
