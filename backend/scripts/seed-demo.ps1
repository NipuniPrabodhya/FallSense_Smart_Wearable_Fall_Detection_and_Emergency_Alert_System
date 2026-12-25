$ErrorActionPreference = "Stop"

$baseUrl = "http://127.0.0.1:5000/api"
$deviceId = "FallSense-DEMO"

Write-Host "================================"
Write-Host "FallSense Demo Data Seeder"
Write-Host "================================"

# Check the backend connection

Invoke-RestMethod `
    -Uri "$baseUrl/health" |
    Out-Null

# Register the demonstration device

$devices = Invoke-RestMethod `
    -Uri "$baseUrl/devices"

$existingDevice = $devices.data |
    Where-Object { $_.deviceId -eq $deviceId }

if (-not $existingDevice) {

    $device = @{
        deviceId = $deviceId
        name = "FallSense Demo Wearable"
        firmwareVersion = "0.2.0"
    } | ConvertTo-Json

    Invoke-RestMethod `
        -Uri "$baseUrl/devices" `
        -Method POST `
        -ContentType "application/json" `
        -Body $device |
        Out-Null

    Write-Host "[SUCCESS] Demo device registered."
}
else {
    Write-Host "[INFO] Demo device already registered."
}

# Generate simulated fall events

Write-Host "[INFO] Generating fall events..."

1..10 | ForEach-Object {

    $fall = @{
        eventId = "SIM-$([guid]::NewGuid())"
        deviceId = $deviceId

        peakAcceleration = (
            Get-Random -Minimum 25 -Maximum 65
        ) / 10

        orientationChange = Get-Random `
            -Minimum 45 -Maximum 90

        inactivityDuration = Get-Random `
            -Minimum 5 -Maximum 15

        minimumAcceleration = 0.4
        source = "simulation"

    } | ConvertTo-Json

    Invoke-RestMethod `
        -Uri "$baseUrl/falls" `
        -Method POST `
        -ContentType "application/json" `
        -Body $fall |
        Out-Null
}

Write-Host "[SUCCESS] 10 simulated fall events created."

# Generate simulated SOS events

1..3 | ForEach-Object {

    $sos = @{
        eventId = "SOS-SIM-$([guid]::NewGuid())"
        deviceId = $deviceId
        source = "simulation"
    } | ConvertTo-Json

    Invoke-RestMethod `
        -Uri "$baseUrl/alerts/sos" `
        -Method POST `
        -ContentType "application/json" `
        -Body $sos |
        Out-Null
}

Write-Host "[SUCCESS] 3 simulated SOS events created."

# Generate motion readings

Write-Host "[INFO] Generating motion readings..."

1..30 | ForEach-Object {

    $motion = @{
        deviceId = $deviceId

        ax = (
            Get-Random -Minimum -15 -Maximum 15
        ) / 100

        ay = (
            Get-Random -Minimum -15 -Maximum 15
        ) / 100

        az = (
            Get-Random -Minimum 85 -Maximum 115
        ) / 100

        gx = Get-Random -Minimum -10 -Maximum 10
        gy = Get-Random -Minimum -10 -Maximum 10
        gz = Get-Random -Minimum -10 -Maximum 10

        temperature = 28

    } | ConvertTo-Json

    Invoke-RestMethod `
        -Uri "$baseUrl/motion" `
        -Method POST `
        -ContentType "application/json" `
        -Body $motion |
        Out-Null

    Start-Sleep -Milliseconds 200
}

Write-Host "[SUCCESS] 30 motion readings created."

# Send device heartbeat

$heartbeat = @{
    batteryLevel = 85
    firmwareVersion = "0.2.0"
} | ConvertTo-Json

Invoke-RestMethod `
    -Uri "$baseUrl/devices/$deviceId/heartbeat" `
    -Method POST `
    -ContentType "application/json" `
    -Body $heartbeat |
    Out-Null

Write-Host "================================"
Write-Host "Demo data seeding completed."
Write-Host "================================"