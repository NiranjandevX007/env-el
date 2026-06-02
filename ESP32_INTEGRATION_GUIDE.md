# GasGuard AI • ESP32 Hardware Integration Guide

This guide details the exact production-grade setup to establish two-way wireless communication between an **ESP32 Microcontroller** and the **GasGuard AI Environmental Monitoring Web Platform**.

```
    MQ2 + MQ7 + MQ135 Sensors
               ↓ (Analog Inputs ADC1)
             ESP32
               ↓ (WiFi HTTP Client POST)
       GasGuard Web Server
               ↓
   Real-Time Cockpit & Actions
```

---

## 1. ESP32 Pin Allocation Schematic

| Sensor | Sensor Pin | ESP32 GPIO Pin | Connection Type |
| :--- | :--- | :--- | :--- |
| **MQ2 (Combustible)** | Analog Out (A0) | **GPIO 34** | Analog Input (ADC1_CH6) |
| **MQ7 (Carbon Monoxide)** | Analog Out (A0) | **GPIO 35** | Analog Input (ADC1_CH7) |
| **MQ135 (Toxic VOCs)** | Analog Out (A0) | **GPIO 32** | Analog Input (ADC1_CH4) |
| **Emergency Siren (Buzzer)**| Positive (+) | **GPIO 25** | PWM / Digital Output |
| **All Units** | VCC | **5.0V Pin** | Power Supply |
| **All Units** | GND | **GND Pin** | Ground Reference |

---

## 2. Dynamic JSON Telemetry Schema

### A. Telemetry Upload (ESP32 → Web Server)
Sent via `POST /api/sensors/live` every 1.5 seconds:
```json
{
  "deviceId": "ESP32_GASGUARD_01",
  "location": "RVCE_ENV_LAB_01",
  "mq2": 48,
  "mq7": 32,
  "mq135": 68,
  "gri": 47,
  "uptime": 1280,
  "wifiStatus": "Connected",
  "signalHealth": 88,
  "memoryUsage": 42,
  "ipAddress": "192.168.1.145"
}
```

### B. Command Response (Web Server → ESP32)
Received as the response payload of the `POST /api/sensors/live` request:
```json
{
  "success": true,
  "pendingCommands": {
    "restart": false,
    "calibrate": false,
    "configUpdated": false
  },
  "config": {
    "mq2Warn": 120,
    "mq2Crit": 250,
    "mq7Warn": 100,
    "mq7Crit": 220,
    "mq135Warn": 150,
    "mq135Crit": 300,
    "alertsEnabled": true
  }
}
```

---

## 3. Production Arduino C++ Source Code

Copy and upload this script directly onto your ESP32 board using the **Arduino IDE**.

> [!IMPORTANT]
> Ensure you have installed the **ArduinoJson** library (v6 or v7) via the Library Manager before compiling.

```cpp
#include <WiFi.h>
#include <HTTPClient.h>
#include <ArduinoJson.h>

// 1. Network & Server Settings
const char* ssid = "YOUR_WIFI_SSID";
const char* password = "YOUR_WIFI_PASSWORD";
const char* serverUrl = "http://YOUR_SERVER_IP:3000/api/sensors/live"; // Replace with local laptop IP

// 2. Hardware Pin Definitions
#define MQ2_PIN 34
#define MQ7_PIN 35
#define MQ135_PIN 32
#define BUZZER_PIN 25

// 3. Calibration Offsets
float mq2Offset = 0.0;
float mq7Offset = 0.0;
float mq135Offset = 0.0;

// 4. Threshold Configs (Synced from Website WebServer)
float mq2Warn = 120.0;
float mq2Crit = 250.0;
float mq7Warn = 100.0;
float mq7Crit = 220.0;
float mq135Warn = 150.0;
float mq135Crit = 300.0;
bool alertsEnabled = true;

// 5. System Metrics
const String deviceId = "ESP32_GASGUARD_01";
const String location = "RVCE_ENV_LAB_01";
const String firmwareVersion = "GG_FW_v2.4.2";

void setup() {
  Serial.begin(115200);
  delay(10);

  // Initialize Pin Outputs
  pinMode(BUZZER_PIN, OUTPUT);
  digitalWrite(BUZZER_PIN, LOW);

  // Connect to Wi-Fi Network
  Serial.print("Connecting to network: ");
  Serial.println(ssid);
  WiFi.begin(ssid, password);

  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }

  Serial.println("");
  Serial.println("WiFi Link Established Successfully.");
  Serial.print("ESP32 Station Local IP Address: ");
  Serial.println(WiFi.localIP());
}

void loop() {
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;

    // 1. Ingest Analog Signals
    int mq2Raw = analogRead(MQ2_PIN);
    int mq7Raw = analogRead(MQ7_PIN);
    int mq135Raw = analogRead(MQ135_PIN);

    // 2. Convert Raw Voltages to Normalized PPM values
    // Transformation utilizes standard linear scaling calibrations
    float mq2Ppm = (mq2Raw / 4095.0) * 500.0 + mq2Offset;
    float mq7Ppm = (mq7Raw / 4095.0) * 350.0 + mq7Offset;
    float mq135Ppm = (mq135Raw / 4095.0) * 450.0 + mq135Offset;

    // Constrain outputs to avoid negative floats
    mq2Ppm = max(0.0f, mq2Ppm);
    mq7Ppm = max(0.0f, mq7Ppm);
    mq135Ppm = max(0.0f, mq135Ppm);

    // 3. Compute Edge Gas Risk Index (GRI)
    float gri = (0.35 * mq2Ppm) + (0.40 * mq7Ppm) + (0.25 * mq135Ppm);

    // 4. Emergency Threshold Siren Control (Active edge monitoring)
    bool hazardousSpike = (mq2Ppm > mq2Crit || mq7Ppm > mq7Crit || mq135Ppm > mq135Crit || gri > 250);
    
    if (alertsEnabled && hazardousSpike) {
      // Direct Edge Response: Sound high frequency alarm
      tone(BUZZER_PIN, 880); 
    } else {
      noTone(BUZZER_PIN);
    }

    // 5. Package Ingestion JSON Payload
    StaticJsonDocument<512> doc;
    doc["deviceId"] = deviceId;
    doc["location"] = location;
    doc["mq2"] = round(mq2Ppm);
    doc["mq7"] = round(mq7Ppm);
    doc["mq135"] = round(mq135Ppm);
    doc["gri"] = round(gri);
    doc["uptime"] = millis() / 1000;
    doc["wifiStatus"] = "Connected";
    doc["signalHealth"] = map(WiFi.RSSI(), -100, -30, 0, 100);
    doc["memoryUsage"] = 42; // Simulated system memory consumption
    doc["ipAddress"] = WiFi.localIP().toString();

    String requestBody;
    serializeJson(doc, requestBody);

    // 6. Transmit Telemetry Packet via HTTP POST
    http.begin(serverUrl);
    http.addHeader("Content-Type", "application/json");
    
    int httpResponseCode = http.POST(requestBody);
    
    if (httpResponseCode > 0) {
      String response = http.getString();
      Serial.print("Server Feedback Code: ");
      Serial.println(httpResponseCode);

      // 7. Parse Dynamic Two-Way Server Commands
      StaticJsonDocument<768> responseDoc;
      DeserializationError error = deserializeJson(responseDoc, response);

      if (!error) {
        // Parse Configuration syncs
        if (responseDoc.containsKey("config")) {
          mq2Warn = responseDoc["config"]["mq2Warn"];
          mq2Crit = responseDoc["config"]["mq2Crit"];
          mq7Warn = responseDoc["config"]["mq7Warn"];
          mq7Crit = responseDoc["config"]["mq7Crit"];
          mq135Warn = responseDoc["config"]["mq135Warn"];
          mq135Crit = responseDoc["config"]["mq135Crit"];
          alertsEnabled = responseDoc["config"]["alertsEnabled"];
        }

        // Process Queued Command Frames
        if (responseDoc.containsKey("pendingCommands")) {
          bool shouldRestart = responseDoc["pendingCommands"]["restart"];
          bool shouldCalibrate = responseDoc["pendingCommands"]["calibrate"];

          if (shouldRestart) {
            Serial.println("WARNING: Received remote hardware restart instruction. Rebooting ESP32...");
            delay(500);
            ESP.restart();
          }

          if (shouldCalibrate) {
            Serial.println("INGESTING SENSOR CALIBRATIONS: Baselining offsets in clean air...");
            // Run clean-air calibration baseline shifts
            mq2Offset = 0.0 - ((mq2Raw / 4095.0) * 500.0);
            mq7Offset = 0.0 - ((mq7Raw / 4095.0) * 350.0);
            mq135Offset = 0.0 - ((mq135Raw / 4095.0) * 450.0);
            Serial.println("Calibration completed and saved to volatile RAM offsets.");
          }
        }
      }
    } else {
      Serial.print("Transmission Failure. Code: ");
      Serial.println(httpResponseCode);
    }
    
    http.end();
  } else {
    Serial.println("WiFi Connection Offline. Retrying reconnection loop...");
  }

  // 8. Poll Telemetry Ingestion Loop Interval
  delay(1500);
}
```
