import { NextResponse } from 'next/server';
import { esp32Broker } from '../../../../lib/esp32Broker';

// GET /api/sensors/live
export async function GET() {
  const state = esp32Broker.getState();
  return NextResponse.json({
    mq2: state.mq2,
    mq7: state.mq7,
    mq135: state.mq135,
    gri: state.gri,
    lastSeen: state.lastSeen,
    status: state.status
  });
}

// POST /api/sensors/live (called by ESP32)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Update live sensor metrics in our broker
    esp32Broker.updateTelemetry({
      mq2: body.mq2,
      mq7: body.mq7,
      mq135: body.mq135,
      gri: body.gri
    });

    // Check if there are any device metrics packed in (ESP32 can bundle it!)
    if (body.uptime !== undefined || body.wifiStatus !== undefined) {
      esp32Broker.updateDeviceMetrics({
        uptime: body.uptime,
        ipAddress: body.ipAddress,
        wifiStatus: body.wifiStatus,
        signalHealth: body.signalHealth,
        memoryUsage: body.memoryUsage,
        deviceId: body.deviceId,
        location: body.location
      });
    }

    // Pull and consume any pending commands to transmit back to the ESP32 in the response!
    const pendingCommands = esp32Broker.consumeCommands();
    const config = esp32Broker.getState().config;

    return NextResponse.json({
      success: true,
      pendingCommands,
      config // Send thresholds down so the ESP32 stays synchronized!
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Malformed JSON payload' },
      { status: 400 }
    );
  }
}
