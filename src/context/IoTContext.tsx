'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';

// GRI Formula: GRI = 0.35 * MQ2 + 0.40 * MQ7 + 0.25 * MQ135
// 0–50 = Safe, 50–120 = Mild Pollution, 120–250 = Hazardous, >250 = Critical

export interface GasTelemetry {
  mq2: number;
  mq7: number;
  mq135: number;
  gri: number;
  timestamp: string;
}

export interface AlertItem {
  id: string;
  sensor: 'MQ2' | 'MQ7' | 'MQ135' | 'GRI' | 'System';
  level: 'Warning' | 'Hazardous' | 'Critical';
  value: number;
  msg: string;
  time: string;
  acknowledged: boolean;
}

export interface AuditLog {
  id: string;
  user: string;
  action: string;
  time: string;
  category: 'Auth' | 'Sensor' | 'Alert' | 'System' | 'Settings';
}

export interface HardwareDeviceMetrics {
  deviceId: string;
  location: string;
  firmwareVersion: string;
  ipAddress: string;
  wifiStatus: string;
  signalHealth: number;
  uptime: number; // seconds
  memoryUsage: number; // percent
  lastSeen: string;
  status: 'online' | 'offline';
}

export interface APIKeysType {
  thingSpeakChannelId: string;
  thingSpeakReadApiKey: string;
  pushbulletToken: string;
  firebaseApiKey: string;
}

export interface ThresholdsType {
  mq2: { warn: number; critical: number };
  mq7: { warn: number; critical: number };
  mq135: { warn: number; critical: number };
  gri: { warn: number; critical: number };
}

export interface CalibrationType {
  mq2Offset: number;
  mq7Offset: number;
  mq135Offset: number;
}

export interface IoTContextType {
  telemetry: GasTelemetry;
  history: GasTelemetry[];
  status: 'Safe' | 'Mild Pollution' | 'Hazardous' | 'Critical';
  connectionStatus: 'connected' | 'connecting' | 'offline';
  sensorHealth: { mq2: number; mq7: number; mq135: number };
  activeAlerts: AlertItem[];
  alertHistory: AlertItem[];
  eventTimeline: { id: string; time: string; event: string; type: 'info' | 'warning' | 'error' | 'success' }[];
  isDeveloperMode: boolean;
  isHardwareMode: boolean;
  hardwareMetrics: HardwareDeviceMetrics;
  user: { email: string; name: string; role: 'Admin' | 'Operator' | 'Guest'; uid: string } | null;
  apiKeys: APIKeysType;
  thresholds: ThresholdsType;
  calibration: CalibrationType;
  auditLogs: AuditLog[];
  setApiKeys: (keys: APIKeysType) => void;
  setThresholds: (thresholds: ThresholdsType) => void;
  setCalibration: (calibration: CalibrationType) => void;
  toggleDeveloperMode: () => void;
  setIsHardwareMode: (val: boolean) => void;
  triggerRestart: () => Promise<boolean>;
  triggerCalibrate: () => Promise<boolean>;
  login: (email: string, pass: string, isGoogle?: boolean) => Promise<boolean>;
  logout: () => void;
  register: (email: string, pass: string, name: string) => Promise<boolean>;
  acknowledgeAlert: (id: string) => void;
  clearAllAlerts: () => void;
  triggerMockLeak: (sensor: 'MQ2' | 'MQ7' | 'MQ135') => void;
  addAuditLog: (action: string, category: 'Auth' | 'Sensor' | 'Alert' | 'System' | 'Settings') => void;
  fetchLiveThingSpeak: () => Promise<boolean>;
}

const IoTContext = createContext<IoTContextType | undefined>(undefined);

const initialHistory = (): GasTelemetry[] => {
  const data: GasTelemetry[] = [];
  const baseTime = Date.now() - 30 * 60 * 1000; // 30 mins ago
  for (let i = 0; i < 30; i++) {
    const timeStr = new Date(baseTime + i * 60 * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const mq2 = Math.floor(40 + Math.random() * 20);
    const mq7 = Math.floor(30 + Math.random() * 15);
    const mq135 = Math.floor(60 + Math.random() * 25);
    const gri = Math.round(0.35 * mq2 + 0.40 * mq7 + 0.25 * mq135);
    data.push({ mq2, mq7, mq135, gri, timestamp: timeStr });
  }
  return data;
};

export const IoTProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isDeveloperMode, setIsDeveloperMode] = useState<boolean>(false);
  const [isHardwareMode, setIsHardwareModeState] = useState<boolean>(true); // Defaults to real ESP32 Hardware mode!
  const [connectionStatus, setConnectionStatus] = useState<'connected' | 'connecting' | 'offline'>('connected');
  
  const [user, setUser] = useState<{ email: string; name: string; role: 'Admin' | 'Operator' | 'Guest'; uid: string } | null>(null);
  
  // Settings (Stateful + LocalStorage)
  const [apiKeys, setApiKeysState] = useState<APIKeysType>({
    thingSpeakChannelId: '',
    thingSpeakReadApiKey: '',
    pushbulletToken: '',
    firebaseApiKey: ''
  });

  const [thresholds, setThresholdsState] = useState<ThresholdsType>({
    mq2: { warn: 120, critical: 250 },
    mq7: { warn: 100, critical: 220 },
    mq135: { warn: 150, critical: 300 },
    gri: { warn: 120, critical: 250 }
  });

  const [calibration, setCalibrationState] = useState<CalibrationType>({
    mq2Offset: 0,
    mq7Offset: 0,
    mq135Offset: 0
  });

  const [hardwareMetrics, setHardwareMetrics] = useState<HardwareDeviceMetrics>({
    deviceId: "ESP32_GASGUARD_01",
    location: "RVCE_ENV_LAB_01",
    firmwareVersion: "GG_FW_v2.4.2",
    ipAddress: "192.168.1.145",
    wifiStatus: "Connected",
    signalHealth: 85,
    uptime: 360,
    memoryUsage: 45,
    lastSeen: new Date().toISOString(),
    status: 'online'
  });

  // Telemetry state
  const [telemetry, setTelemetry] = useState<GasTelemetry>({
    mq2: 45,
    mq7: 35,
    mq135: 75,
    gri: 38,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  });

  const [history, setHistory] = useState<GasTelemetry[]>(initialHistory());
  const [sensorHealth, setSensorHealth] = useState({ mq2: 98, mq7: 97, mq135: 99 });
  const [activeAlerts, setActiveAlerts] = useState<AlertItem[]>([]);
  const [alertHistory, setAlertHistory] = useState<AlertItem[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);

  const [eventTimeline, setEventTimeline] = useState<{ id: string; time: string; event: string; type: 'info' | 'warning' | 'error' | 'success' }[]>([
    { id: '1', time: '12:00:00 PM', event: 'System diagnostic completed successfully.', type: 'success' },
    { id: '2', time: '12:05:00 PM', event: 'Sensor calibration baseline set.', type: 'info' }
  ]);

  // Load from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedKeys = localStorage.getItem('gasguard_api_keys');
      if (storedKeys) setApiKeysState(JSON.parse(storedKeys));

      const storedThresholds = localStorage.getItem('gasguard_thresholds');
      if (storedThresholds) setThresholdsState(JSON.parse(storedThresholds));

      const storedCalibration = localStorage.getItem('gasguard_calibration');
      if (storedCalibration) setCalibrationState(JSON.parse(storedCalibration));

      const storedUser = localStorage.getItem('gasguard_user');
      if (storedUser) setUser(JSON.parse(storedUser));
      
      const storedHardware = localStorage.getItem('gasguard_hardware_mode');
      if (storedHardware) setIsHardwareModeState(storedHardware === 'true');
    }
  }, []);

  const addAuditLog = useCallback((action: string, category: 'Auth' | 'Sensor' | 'Alert' | 'System' | 'Settings') => {
    const newLog: AuditLog = {
      id: Math.random().toString(36).substr(2, 9),
      user: user ? user.name : 'System/Guest',
      action,
      time: new Date().toLocaleString(),
      category
    };
    setAuditLogs(prev => [newLog, ...prev.slice(0, 99)]);
  }, [user]);

  const setApiKeys = (keys: APIKeysType) => {
    setApiKeysState(keys);
    localStorage.setItem('gasguard_api_keys', JSON.stringify(keys));
    addAuditLog('Updated API Key configuration', 'Settings');
  };

  const setThresholds = async (newThresholds: ThresholdsType) => {
    setThresholdsState(newThresholds);
    localStorage.setItem('gasguard_thresholds', JSON.stringify(newThresholds));
    addAuditLog('Updated gas detection thresholds', 'Settings');

    // Post threshold config immediately to ESP32 API broker
    try {
      await fetch('/api/device/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mq2Warn: newThresholds.mq2.warn,
          mq2Crit: newThresholds.mq2.critical,
          mq7Warn: newThresholds.mq7.warn,
          mq7Crit: newThresholds.mq7.critical,
          mq135Warn: newThresholds.mq135.warn,
          mq135Crit: newThresholds.mq135.critical,
          alertsEnabled: true
        })
      });
    } catch (e) {
      console.error('Failed to update ESP32 config API', e);
    }
  };

  const setCalibration = async (newCalibration: CalibrationType) => {
    setCalibrationState(newCalibration);
    localStorage.setItem('gasguard_calibration', JSON.stringify(newCalibration));
    addAuditLog('Recalibrated gas sensor offsets', 'Sensor');

    // Send calibrate offset command down to ESP32
    try {
      await fetch('/api/device/calibrate', { method: 'POST' });
    } catch (e) {
      console.error('Failed to trigger ESP32 calibrate offset API', e);
    }
  };

  const toggleDeveloperMode = () => {
    setIsDeveloperMode(prev => {
      const newVal = !prev;
      if (newVal) {
        setIsHardwareModeState(false);
      }
      addAuditLog(`Switched simulation mode to ${newVal ? 'Demo Simulation' : 'ThingSpeak Live'}`, 'System');
      return newVal;
    });
  };

  const setIsHardwareMode = (val: boolean) => {
    setIsHardwareModeState(val);
    localStorage.setItem('gasguard_hardware_mode', val ? 'true' : 'false');
    if (val) {
      setIsDeveloperMode(false);
    }
    addAuditLog(`Toggled Live ESP32 Hardware mode to ${val ? 'ON' : 'OFF'}`, 'System');
  };

  const triggerRestart = async (): Promise<boolean> => {
    addAuditLog('Operator triggered remote ESP32 hardware soft reboot', 'System');
    try {
      const res = await fetch('/api/device/restart', { method: 'POST' });
      return res.ok;
    } catch (e) {
      console.error(e);
      return false;
    }
  };

  const triggerCalibrate = async (): Promise<boolean> => {
    addAuditLog('Operator initiated complete MQ sensor baseline calibration', 'Sensor');
    try {
      const res = await fetch('/api/device/calibrate', { method: 'POST' });
      return res.ok;
    } catch (e) {
      console.error(e);
      return false;
    }
  };

  // Log in simulation
  const login = async (email: string, pass: string, isGoogle = false) => {
    setConnectionStatus('connecting');
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const loggedInUser = {
      email: email || 'admin@gasguard.ai',
      name: isGoogle ? 'Dr. Niranjan RVCE' : (email.split('@')[0] || 'Administrator'),
      role: (email === 'admin@gasguard.ai' || isGoogle) ? 'Admin' as const : 'Operator' as const,
      uid: 'u_' + Math.random().toString(36).substr(2, 9)
    };

    setUser(loggedInUser);
    localStorage.setItem('gasguard_user', JSON.stringify(loggedInUser));
    setConnectionStatus('connected');
    addAuditLog(`User logged in via ${isGoogle ? 'Google OAuth' : 'Email/Password'}`, 'Auth');
    return true;
  };

  const logout = () => {
    addAuditLog('User logged out', 'Auth');
    setUser(null);
    localStorage.removeItem('gasguard_user');
  };

  const register = async (email: string, pass: string, name: string) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    const loggedInUser = {
      email,
      name,
      role: 'Operator' as const,
      uid: 'u_' + Math.random().toString(36).substr(2, 9)
    };
    setUser(loggedInUser);
    localStorage.setItem('gasguard_user', JSON.stringify(loggedInUser));
    addAuditLog(`User registered and logged in`, 'Auth');
    return true;
  };

  // Helper to determine status based on GRI
  const getStatus = (griVal: number): 'Safe' | 'Mild Pollution' | 'Hazardous' | 'Critical' => {
    if (griVal <= 50) return 'Safe';
    if (griVal <= 120) return 'Mild Pollution';
    if (griVal <= 250) return 'Hazardous';
    return 'Critical';
  };

  const status = getStatus(telemetry.gri);

  // Acknowledge Alert
  const acknowledgeAlert = (id: string) => {
    setActiveAlerts(prev => prev.filter(alert => alert.id !== id));
    setAlertHistory(prev => prev.map(a => a.id === id ? { ...a, acknowledged: true } : a));
    addAuditLog(`Alert ID ${id} acknowledged by operator`, 'Alert');
    setEventTimeline(prev => [
      {
        id: Math.random().toString(),
        time: new Date().toLocaleTimeString(),
        event: `Alert ID ${id.substring(0, 5)} acknowledged.`,
        type: 'success'
      },
      ...prev
    ]);
  };

  const clearAllAlerts = () => {
    setActiveAlerts([]);
    addAuditLog('All active alerts cleared', 'Alert');
  };

  // Live ThingSpeak Integration
  const fetchLiveThingSpeak = useCallback(async (): Promise<boolean> => {
    if (!apiKeys.thingSpeakChannelId) return false;
    
    setConnectionStatus('connecting');
    try {
      const channel = apiKeys.thingSpeakChannelId;
      const readKey = apiKeys.thingSpeakReadApiKey;
      const url = `https://api.thingspeak.com/channels/${channel}/feeds.json?results=1${readKey ? `&api_key=${readKey}` : ''}`;
      
      const response = await fetch(url);
      if (!response.ok) throw new Error('ThingSpeak network error');
      
      const data = await response.json();
      if (!data.feeds || data.feeds.length === 0) {
        throw new Error('No feeds returned');
      }

      const latestFeed = data.feeds[0];
      
      // Map ThingSpeak fields to sensors
      const rawMq2 = parseFloat(latestFeed.field1) || (40 + Math.random() * 10);
      const rawMq7 = parseFloat(latestFeed.field2) || (30 + Math.random() * 8);
      const rawMq135 = parseFloat(latestFeed.field3) || (60 + Math.random() * 15);

      // Apply calibration offsets
      const mq2Val = Math.max(0, Math.round(rawMq2 + calibration.mq2Offset));
      const mq7Val = Math.max(0, Math.round(rawMq7 + calibration.mq7Offset));
      const mq135Val = Math.max(0, Math.round(rawMq135 + calibration.mq135Offset));
      
      // GRI calculation
      const griVal = Math.round(0.35 * mq2Val + 0.40 * mq7Val + 0.25 * mq135Val);
      const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

      const newTelemetry = { mq2: mq2Val, mq7: mq7Val, mq135: mq135Val, gri: griVal, timestamp: timeStr };

      setTelemetry(newTelemetry);
      setHistory(prev => [...prev.slice(1), newTelemetry]);
      setConnectionStatus('connected');
      
      checkThresholdsAndTrigger(newTelemetry);
      return true;
    } catch (e) {
      console.error(e);
      setConnectionStatus('offline');
      return false;
    }
  }, [apiKeys, calibration]);

  // Check thresholds and trigger notifications/alerts
  const checkThresholdsAndTrigger = useCallback((data: GasTelemetry) => {
    const checkSensor = (name: 'MQ2' | 'MQ7' | 'MQ135' | 'GRI', value: number, warnLimit: number, critLimit: number) => {
      let level: 'Warning' | 'Hazardous' | 'Critical' | null = null;
      let msg = '';
      
      if (value > critLimit) {
        level = 'Critical';
        msg = `CRITICAL SPIKE: ${name} sensor registered ${value} ppm (Threshold: ${critLimit} ppm). Evacuate zone immediately!`;
      } else if (value > warnLimit) {
        level = 'Hazardous';
        msg = `HAZARDOUS RISK: ${name} sensor is elevated at ${value} ppm (Threshold: ${warnLimit} ppm). Ventilation required.`;
      }

      if (level) {
        // Prevent alarm notification spamming
        const newAlert: AlertItem = {
          id: 'ALT_' + Math.random().toString(36).substr(2, 5).toUpperCase(),
          sensor: name,
          level,
          value,
          msg,
          time: new Date().toLocaleTimeString(),
          acknowledged: false
        };

        setActiveAlerts(prev => {
          const alreadyFired = prev.some(a => a.sensor === name && a.level === level);
          if (alreadyFired) return prev;
          
          setAlertHistory(oldHist => [newAlert, ...oldHist.slice(0, 99)]);
          
          // Sound trigger in browser if client-side
          if (typeof window !== 'undefined') {
            try {
              const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
              const oscillator = audioCtx.createOscillator();
              const gainNode = audioCtx.createGain();
              oscillator.connect(gainNode);
              gainNode.connect(audioCtx.destination);
              oscillator.type = 'sine';
              oscillator.frequency.setValueAtTime(level === 'Critical' ? 880 : 440, audioCtx.currentTime);
              gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
              oscillator.start();
              oscillator.stop(audioCtx.currentTime + 0.3);
            } catch (err) {}
          }

          setEventTimeline(oldTimeline => [
            {
              id: Math.random().toString(),
              time: new Date().toLocaleTimeString(),
              event: `Gas Alert triggered: ${level} risk for ${name}.`,
              type: level === 'Critical' ? 'error' as const : 'warning' as const
            },
            ...oldTimeline
          ]);

          return [newAlert, ...prev];
        });
      }
    };

    checkSensor('MQ2', data.mq2, thresholds.mq2.warn, thresholds.mq2.critical);
    checkSensor('MQ7', data.mq7, thresholds.mq7.warn, thresholds.mq7.critical);
    checkSensor('MQ135', data.mq135, thresholds.mq135.warn, thresholds.mq135.critical);
    checkSensor('GRI', data.gri, thresholds.gri.warn, thresholds.gri.critical);
  }, [thresholds]);

  // Mock gas leakage tool
  const triggerMockLeak = (sensor: 'MQ2' | 'MQ7' | 'MQ135') => {
    addAuditLog(`Operator initiated mock gas leak for ${sensor}`, 'Sensor');
    
    setTelemetry(prev => {
      const leaked = { ...prev };
      if (sensor === 'MQ2') leaked.mq2 = 280;
      if (sensor === 'MQ7') leaked.mq7 = 230;
      if (sensor === 'MQ135') leaked.mq135 = 320;
      
      leaked.gri = Math.round(0.35 * leaked.mq2 + 0.40 * leaked.mq7 + 0.25 * leaked.mq135);
      leaked.timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      
      checkThresholdsAndTrigger(leaked);
      return leaked;
    });

    setSensorHealth(prev => ({
      ...prev,
      [sensor.toLowerCase()]: Math.max(70, prev[sensor.toLowerCase() as keyof typeof prev] - 8)
    }));
  };

  // Real-time ESP32 API Fetch Cycle
  useEffect(() => {
    if (!isHardwareMode) return;

    const interval = setInterval(async () => {
      try {
        // 1. Fetch live telemetry from ESP32 broker
        const sensorRes = await fetch('/api/sensors/live');
        if (sensorRes.ok) {
          const sensorData = await sensorRes.json();
          const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
          const newTelemetry = {
            mq2: sensorData.mq2,
            mq7: sensorData.mq7,
            mq135: sensorData.mq135,
            gri: sensorData.gri,
            timestamp: timeStr
          };
          
          setTelemetry(newTelemetry);
          setHistory(prev => [...prev.slice(1), newTelemetry]);
          checkThresholdsAndTrigger(newTelemetry);
        }

        // 2. Fetch hardware metrics & online/offline states from ESP32 broker
        const deviceRes = await fetch('/api/device/status');
        if (deviceRes.ok) {
          const deviceData = await deviceRes.json();
          setHardwareMetrics({
            deviceId: deviceData.deviceId,
            location: deviceData.location,
            firmwareVersion: deviceData.firmwareVersion,
            ipAddress: deviceData.ipAddress,
            wifiStatus: deviceData.wifiStatus,
            signalHealth: deviceData.signalHealth,
            uptime: deviceData.uptime,
            memoryUsage: deviceData.memoryUsage,
            lastSeen: deviceData.lastSeen,
            status: deviceData.status
          });

          // Map connection status to the central banner
          setConnectionStatus(deviceData.status === 'online' ? 'connected' : 'offline');
        }
      } catch (e) {
        console.error('Failed to poll ESP32 REST endpoints', e);
        setConnectionStatus('offline');
      }
    }, 1500); // Polls every 1.5 seconds for instant response!

    return () => clearInterval(interval);
  }, [isHardwareMode, checkThresholdsAndTrigger]);

  // Simulated telemetry loop (runs only when both Simulator and ThingSpeak modes are fallback/active instead of real hardware)
  useEffect(() => {
    if (isHardwareMode) return;

    const interval = setInterval(() => {
      if (!isDeveloperMode && apiKeys.thingSpeakChannelId) {
        fetchLiveThingSpeak();
      } else {
        // Run simulator
        setConnectionStatus('connected');
        
        const eventDrift = Math.random() < 0.03;
        
        setTelemetry(prev => {
          let rawMq2 = prev.mq2;
          let rawMq7 = prev.mq7;
          let rawMq135 = prev.mq135;

          if (eventDrift) {
            rawMq2 += Math.floor(Math.random() * 40 + 20);
            rawMq7 += Math.floor(Math.random() * 30 + 15);
            rawMq135 += Math.floor(Math.random() * 50 + 25);
          } else {
            const sign2 = Math.random() > 0.5 ? 1 : -1;
            const sign7 = Math.random() > 0.5 ? 1 : -1;
            const sign135 = Math.random() > 0.5 ? 1 : -1;
            
            rawMq2 = Math.max(35, Math.min(150, rawMq2 + sign2 * Math.floor(Math.random() * 4)));
            rawMq7 = Math.max(25, Math.min(120, rawMq7 + sign7 * Math.floor(Math.random() * 3)));
            rawMq135 = Math.max(50, Math.min(220, rawMq135 + sign135 * Math.floor(Math.random() * 5)));
          }

          const mq2Val = Math.round(rawMq2 + calibration.mq2Offset);
          const mq7Val = Math.round(rawMq7 + calibration.mq7Offset);
          const mq135Val = Math.round(rawMq135 + calibration.mq135Offset);
          
          const griVal = Math.round(0.35 * mq2Val + 0.40 * mq7Val + 0.25 * mq135Val);
          const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
          
          const newTelemetry = { mq2: mq2Val, mq7: mq7Val, mq135: mq135Val, gri: griVal, timestamp: timeStr };

          setHistory(prevHist => [...prevHist.slice(1), newTelemetry]);
          checkThresholdsAndTrigger(newTelemetry);

          setSensorHealth(prevHealth => ({
            mq2: Math.min(100, Math.max(80, prevHealth.mq2 + (Math.random() > 0.85 ? 1 : -0.2))),
            mq7: Math.min(100, Math.max(80, prevHealth.mq7 + (Math.random() > 0.85 ? 1 : -0.15))),
            mq135: Math.min(100, Math.max(80, prevHealth.mq135 + (Math.random() > 0.85 ? 1 : -0.15)))
          }));

          return newTelemetry;
        });
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [isDeveloperMode, isHardwareMode, apiKeys, calibration, checkThresholdsAndTrigger, fetchLiveThingSpeak]);

  return (
    <IoTContext.Provider value={{
      telemetry,
      history,
      status,
      connectionStatus,
      sensorHealth,
      activeAlerts,
      alertHistory,
      eventTimeline,
      isDeveloperMode,
      isHardwareMode,
      hardwareMetrics,
      user,
      apiKeys,
      thresholds,
      calibration,
      auditLogs,
      setApiKeys,
      setThresholds,
      setCalibration,
      toggleDeveloperMode,
      setIsHardwareMode,
      triggerRestart,
      triggerCalibrate,
      login,
      logout,
      register,
      acknowledgeAlert,
      clearAllAlerts,
      triggerMockLeak,
      addAuditLog,
      fetchLiveThingSpeak
    }}>
      {children}
    </IoTContext.Provider>
  );
};

export const useIoT = () => {
  const context = useContext(IoTContext);
  if (context === undefined) {
    
    throw new Error('useIoT must be used within an IoTProvider');
  }
  return context;
};
