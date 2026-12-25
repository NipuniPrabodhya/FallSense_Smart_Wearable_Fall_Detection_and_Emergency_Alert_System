# FallSense – Frontend integration

This is the original React/Vite frontend with all seven dashboard pages connected to the previously developed FallSense REST API and Socket.IO server. The layout, charts, styles, navigation, filters and CSV functionality were retained. It is a local prototype, not a validated emergency response service.

## Install in the existing repository

1. Back up any uncommitted frontend work. Open the existing repository in PowerShell and run `git status`.
2. Make sure you are on `feature/frontend-integration` (or create that branch from the tested backend branch if it does not exist).
3. Extract the downloaded ZIP outside the repository. Copy the contents of its `frontend` folder into the existing project's `frontend` folder, replacing matching files. Do not copy the outer folder inside the existing frontend directory. Do not replace the repository's `.git` directory or backend.
4. The archive deliberately does not include `.env`, `node_modules`, build output or a Git repository. Keep your existing local `.env`.
5. If there is no local `.env`, run `Copy-Item .env.example .env` in the frontend directory. For testing with simulated events, open .env and use these values:

```dotenv
VITE_API_BASE_URL=http://127.0.0.1:5000/api
VITE_SOCKET_URL=http://127.0.0.1:5000
VITE_DATA_SOURCE=simulation
VITE_DEVICE_ID=FallSense-001
```

Use `VITE_DATA_SOURCE=device` only to view events tagged as device events. The backend currently does not tag motion telemetry or heartbeats with verified provenance.

## Start and test

In the backend directory, run `npm run dev`. Wait for MongoDB and HTTP server startup. In a separate terminal, from the frontend directory:

```powershell
npm ci
npm run lint
npm test
npm run build
npm run dev
```

Open http://localhost:5173. If Vite starts on another port, use the URL shown in the terminal and ensure the backend CLIENT_URL matches it. Restart Vite after changing .env. If an existing Vite server is running, stop it first.

### Verify the API before testing the UI

```powershell
Invoke-RestMethod "http://127.0.0.1:5000/api/health"
Invoke-RestMethod "http://127.0.0.1:5000/api/devices"
Invoke-RestMethod "http://127.0.0.1:5000/api/analytics/overview?source=simulation"
Invoke-RestMethod "http://127.0.0.1:5000/api/motion/FallSense-001/history?limit=30"
Invoke-RestMethod "http://127.0.0.1:5000/api/settings/FallSense-001"
```

The backend is expected to return { success, message, data }. List endpoints use the previously agreed shapes: devices and motion are arrays, falls use { events, pagination }, alerts use { alerts, pagination }, and analytics uses the aggregation contract from the backend implementation.

### Integration checklist

- Overview: counts match API results; empty/unknown battery is not shown as 0%.
- Live Monitoring: send test motion readings to the existing motion API and check charts, pause and resume. Refresh does not delete server history.
- History: search, status and date filters, pagination and source-tagged CSV.
- Emergency alerts: in simulation mode, create a simulated SOS or fall, acknowledge it, then resolve or cancel it. Verify MongoDB persistence and history. Buttons are disabled in device mode for simulation creation.
- Devices: send a heartbeat and stop sending it; status changes as the backend timeout expires. Battery remains unreported until measured.
- Analytics: select 7, 30 and 90 days. Export the aggregate summary.
- Settings: edit a permitted configuration value, save, reload the page and verify it persisted. Restore Defaults stages values until Save Settings is clicked.
- Stop and restart the backend to check the connection indicator and stale/error messages.

No external notifications, hardware diagnostic checks, authentic device verification, user authentication or firmware settings synchronization are implemented by this frontend. Do not rely on it for emergencies or expose its unauthenticated API publicly. Use demo contact details only.

## Git history

Run the following from the existing frontend directory, after copying the files and running the validation commands. These are logical staging groups, not fabricated history. Skip any group with no changes, and check `git diff --cached --stat` before each commit. Do not stage the downloaded archive or `.env`.

```powershell
git status --short
git branch --show-current

git add .env.example .gitignore
git commit -m "chore(frontend): finalize local integration environment configuration"

git add src/services/api.js src/services/socket.js src/services/dataAdapters.js src/hooks/useResource.js src/components/ResourceNotice.jsx
git commit -m "feat(frontend): implement shared API client and realtime data loading"

git add src/layouts/DashboardLayout.jsx src/components/Header.jsx
git commit -m "feat(realtime): connect dashboard layout and display connection status"

git add src/pages/Overview.jsx
git commit -m "feat(overview): integrate backend statistics and motion history"

git add src/pages/LiveMonitoring.jsx
git commit -m "feat(monitoring): integrate live motion telemetry"

git add src/pages/FallHistory.jsx src/services/exportService.js
git commit -m "feat(history): integrate fall records and CSV export"

git add src/pages/EmergencyAlerts.jsx
git commit -m "feat(alerts): integrate persistent emergency events"

git add src/pages/Devices.jsx
git commit -m "feat(devices): integrate heartbeat and battery monitoring"

git add src/pages/Analytics.jsx
git commit -m "feat(analytics): integrate backend analytics and reporting"

git add src/pages/Settings.jsx src/services/settingsService.js src/styles/dashboard.css
git commit -m "feat(settings): integrate persistent device configuration"

git add src/App.jsx public/fallsense.svg
git commit -m "chore(frontend): clean legacy routing and complete favicon"

git add package.json tests
git commit -m "test(frontend): cover data adapters and settings validation"

git add INTEGRATION_GUIDE.md README.md
git commit -m "docs(frontend): document backend integration and verification"

git status
git log --oneline -15
git push
```

The package dependencies and package-lock remain the same; only a test script was added to package.json. Any pre-existing mock fixture modules are retained for historical reference, but the seven active dashboard pages do not use simulated local datasets.

## Validation performed

- ESLint passed on the updated source.
- Six Node unit tests passed.
- A Vite production build was attempted; the dependency archive contains Windows native Rolldown binaries, not the Linux binary required by the build environment. Run the production build on your Windows computer before merging.
- The local MongoDB backend and physical ESP32 were not available to the editor; end-to-end API and hardware testing must be completed on your machine.
