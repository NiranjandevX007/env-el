import { NextResponse } from 'next/server';
import { esp32Broker } from '../../../../lib/esp32Broker';

// POST /api/device/config
export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Update global threshold configs
    esp32Broker.updateConfig({
      mq2Warn: body.mq2Warn,
      mq2Crit: body.mq2Crit,
      mq7Warn: body.mq7Warn,
      mq7Crit: body.mq7Crit,
      mq135Warn: body.mq135Warn,
      mq135Crit: body.mq135Crit,
      alertsEnabled: body.alertsEnabled
    });

    return NextResponse.json({
      success: true,
      message: 'Configuration queued for transmission',
      currentState: esp32Broker.getState()
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to update config' },
      { status: 400 }
    );
  }
}
