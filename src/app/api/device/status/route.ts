import { NextResponse } from 'next/server';
import { esp32Broker } from '../../../../lib/esp32Broker';

// GET /api/device/status
export async function GET() {
  const state = esp32Broker.getState();
  return NextResponse.json({
    deviceId: state.deviceId,
    location: state.location,
    firmwareVersion: state.firmwareVersion,
    ipAddress: state.ipAddress,
    wifiStatus: state.wifiStatus,
    signalHealth: state.signalHealth,
    uptime: state.uptime,
    memoryUsage: state.memoryUsage,
    lastSeen: state.lastSeen,
    status: state.status,
    config: state.config
  });
}

// POST /api/device/status (called by ESP32 to update system stats)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    esp32Broker.updateDeviceMetrics({
      uptime: body.uptime,
      ipAddress: body.ipAddress,
      wifiStatus: body.wifiStatus,
      signalHealth: body.signalHealth,
      memoryUsage: body.memoryUsage,
      deviceId: body.deviceId,
      location: body.location
    });

    const pendingCommands = esp32Broker.consumeCommands();

    return NextResponse.json({
      success: true,
      pendingCommands
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Malformed status data' },
      { status: 400 }
    );
  }
}
