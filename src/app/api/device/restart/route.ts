import { NextResponse } from 'next/server';
import { esp32Broker } from '../../../../lib/esp32Broker';

// POST /api/device/restart
export async function POST() {
  esp32Broker.queueCommand('restart');
  return NextResponse.json({
    success: true,
    message: 'Soft restart command queued for ESP32 hardware'
  });
}
