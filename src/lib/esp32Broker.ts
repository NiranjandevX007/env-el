export interface ESP32State {
  deviceId: string;
  location: string;
  firmwareVersion: string;
  ipAddress: string;
  wifiStatus: string;
  signalHealth: number;
  uptime: number; // in seconds
  memoryUsage: number; // in percentage
  lastSeen: string;
  status: 'online' | 'offline';
  
  // Telemetry
  mq2: number;
  mq7: number;
  mq135: number;
  gri: number;

  // Active configurations
  config: {
    mq2Warn: number;
    mq2Crit: number;
    mq7Warn: number;
    mq7Crit: number;
    mq135Warn: number;
    mq135Crit: number;
    alertsEnabled: boolean;
  };

  // Commands queued to be pulled by the ESP32 on next poll/request
  pendingCommands: {
    restart: boolean;
    calibrate: boolean;
    configUpdated: boolean;
  };
}

const defaultState: ESP32State = {
  deviceId: "ESP32_GASGUARD_01",
  location: "RVCE_ENV_LAB_01",
  firmwareVersion: "GG_FW_v2.4.2",
  ipAddress: "192.168.1.145",
  wifiStatus: "Connected",
  signalHealth: 88,
  uptime: 360,
  memoryUsage: 42,
  lastSeen: new Date().toISOString(),
  status: 'online',
  
  mq2: 45,
  mq7: 35,
  mq135: 75,
  gri: 38,

  config: {
    mq2Warn: 120,
    mq2Crit: 250,
    mq7Warn: 100,
    mq7Crit: 220,
    mq135Warn: 150,
    mq135Crit: 300,
    alertsEnabled: true,
  },

  pendingCommands: {
    restart: false,
    calibrate: false,
    configUpdated: false,
  }
};

const globalForEsp32 = global as unknown as {
  esp32State: ESP32State;
};

if (!globalForEsp32.esp32State) {
  globalForEsp32.esp32State = { ...defaultState };
}

export const esp32Broker = {
  getState: (): ESP32State => {
    // If the last seen is older than 8 seconds, transition device to offline!
    const lastSeenTime = new Date(globalForEsp32.esp32State.lastSeen).getTime();
    const currentTime = new Date().getTime();
    
    if (currentTime - lastSeenTime > 8000) {
      globalForEsp32.esp32State.status = 'offline';
      globalForEsp32.esp32State.signalHealth = 0;
    } else {
      globalForEsp32.esp32State.status = 'online';
    }
    
    return globalForEsp32.esp32State;
  },

  updateTelemetry: (data: Partial<Pick<ESP32State, 'mq2' | 'mq7' | 'mq135' | 'gri' | 'status'>>) => {
    globalForEsp32.esp32State.mq2 = data.mq2 ?? globalForEsp32.esp32State.mq2;
    globalForEsp32.esp32State.mq7 = data.mq7 ?? globalForEsp32.esp32State.mq7;
    globalForEsp32.esp32State.mq135 = data.mq135 ?? globalForEsp32.esp32State.mq135;
    
    // Auto-calculate GRI if not sent directly
    if (data.gri !== undefined) {
      globalForEsp32.esp32State.gri = data.gri;
    } else {
      globalForEsp32.esp32State.gri = Math.round(
        0.35 * globalForEsp32.esp32State.mq2 + 
        0.40 * globalForEsp32.esp32State.mq7 + 
        0.25 * globalForEsp32.esp32State.mq135
      );
    }
    
    globalForEsp32.esp32State.lastSeen = new Date().toISOString();
    globalForEsp32.esp32State.status = 'online';
  },

  updateDeviceMetrics: (data: Partial<Pick<ESP32State, 'uptime' | 'ipAddress' | 'wifiStatus' | 'signalHealth' | 'memoryUsage' | 'deviceId' | 'location'>>) => {
    globalForEsp32.esp32State.uptime = data.uptime ?? globalForEsp32.esp32State.uptime;
    globalForEsp32.esp32State.ipAddress = data.ipAddress ?? globalForEsp32.esp32State.ipAddress;
    globalForEsp32.esp32State.wifiStatus = data.wifiStatus ?? globalForEsp32.esp32State.wifiStatus;
    globalForEsp32.esp32State.signalHealth = data.signalHealth ?? globalForEsp32.esp32State.signalHealth;
    globalForEsp32.esp32State.memoryUsage = data.memoryUsage ?? globalForEsp32.esp32State.memoryUsage;
    globalForEsp32.esp32State.deviceId = data.deviceId ?? globalForEsp32.esp32State.deviceId;
    globalForEsp32.esp32State.location = data.location ?? globalForEsp32.esp32State.location;
    globalForEsp32.esp32State.lastSeen = new Date().toISOString();
    globalForEsp32.esp32State.status = 'online';
  },

  updateConfig: (newConfig: Partial<ESP32State['config']>) => {
    globalForEsp32.esp32State.config = {
      ...globalForEsp32.esp32State.config,
      ...newConfig
    };
    globalForEsp32.esp32State.pendingCommands.configUpdated = true;
  },

  queueCommand: (command: 'restart' | 'calibrate') => {
    globalForEsp32.esp32State.pendingCommands[command] = true;
  },

  consumeCommands: (): ESP32State['pendingCommands'] => {
    const commands = { ...globalForEsp32.esp32State.pendingCommands };
    // Reset after consumption
    globalForEsp32.esp32State.pendingCommands.restart = false;
    globalForEsp32.esp32State.pendingCommands.calibrate = false;
    globalForEsp32.esp32State.pendingCommands.configUpdated = false;
    return commands;
  }
};
