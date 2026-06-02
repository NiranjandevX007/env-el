import { NextResponse } from 'next/server';
import { esp32Broker } from '../../../../lib/esp32Broker';

// POST /api/device/calibrate
export async function POST() {
  esp32Broker.queueCommand('calibrate');
  return NextResponse.json({
    success: true,
    message: 'Sensor recalibration routine queued for ESP32'
  });
}
