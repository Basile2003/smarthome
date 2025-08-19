import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Sensor {
  id: string;
  name: string;
  type: string;
  room: string;
  floor: string;
  value: number;
  unit: string;
  status: 'active' | 'inactive' | 'error';
  lastUpdate: Date;
  minThreshold?: number;
  maxThreshold?: number;
}

export interface Equipment {
  id: string;
  name: string;
  type: string;
  room: string;
  floor: string;
  status: 'on' | 'off';
  controllable: boolean;
  value?: number;
  lastUpdate: Date;
}

export interface Alert {
  id: string;
  type: 'warning' | 'error' | 'info';
  message: string;
  sensorId?: string;
  equipmentId?: string;
  timestamp: Date;
  acknowledged: boolean;
  priority: 'low' | 'medium' | 'high';
}

export interface Room {
  id: string;
  name: string;
  floor: string;
  area: number;
  sensors: string[];
  equipment: string[];
}

interface DataContextType {
  sensors: Sensor[];
  equipment: Equipment[];
  alerts: Alert[];
  rooms: Room[];
  updateSensor: (id: string, updates: Partial<Sensor>) => void;
  updateEquipment: (id: string, updates: Partial<Equipment>) => void;
  acknowledgeAlert: (id: string) => void;
  addRoom: (room: Omit<Room, 'id'>) => void;
  addSensor: (sensor: Omit<Sensor, 'id'>) => void;
  addEquipment: (equipment: Omit<Equipment, 'id'>) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [sensors, setSensors] = useState<Sensor[]>([
    {
      id: '1',
      name: 'Température Bureau A',
      type: 'temperature',
      room: 'Bureau A',
      floor: 'RDC',
      value: 22.5,
      unit: '°C',
      status: 'active',
      lastUpdate: new Date(),
      minThreshold: 18,
      maxThreshold: 26
    },
    {
      id: '2',
      name: 'Humidité Bureau A',
      type: 'humidity',
      room: 'Bureau A',
      floor: 'RDC',
      value: 45,
      unit: '%',
      status: 'active',
      lastUpdate: new Date(),
      maxThreshold: 60
    },
    {
      id: '3',
      name: 'CO₂ Salle Réunion',
      type: 'co2',
      room: 'Salle Réunion',
      floor: '1er',
      value: 850,
      unit: 'ppm',
      status: 'active',
      lastUpdate: new Date(),
      maxThreshold: 1000
    },
    {
      id: '4',
      name: 'Luminosité Hall',
      type: 'light',
      room: 'Hall',
      floor: 'RDC',
      value: 320,
      unit: 'lux',
      status: 'active',
      lastUpdate: new Date(),
      minThreshold: 200
    }
  ]);

  const [equipment, setEquipment] = useState<Equipment[]>([
    {
      id: '1',
      name: 'Climatisation Bureau A',
      type: 'hvac',
      room: 'Bureau A',
      floor: 'RDC',
      status: 'on',
      controllable: true,
      value: 22,
      lastUpdate: new Date()
    },
    {
      id: '2',
      name: 'Éclairage Hall',
      type: 'lighting',
      room: 'Hall',
      floor: 'RDC',
      status: 'on',
      controllable: true,
      value: 80,
      lastUpdate: new Date()
    },
    {
      id: '3',
      name: 'Porte Bureau A',
      type: 'door',
      room: 'Bureau A',
      floor: 'RDC',
      status: 'off',
      controllable: true,
      lastUpdate: new Date()
    }
  ]);

  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: '1',
      type: 'warning',
      message: 'Niveau de CO₂ élevé dans la Salle Réunion',
      sensorId: '3',
      timestamp: new Date(),
      acknowledged: false,
      priority: 'medium'
    }
  ]);

  const [rooms, setRooms] = useState<Room[]>([
    {
      id: '1',
      name: 'Bureau A',
      floor: 'RDC',
      area: 25,
      sensors: ['1', '2'],
      equipment: ['1', '3']
    },
    {
      id: '2',
      name: 'Salle Réunion',
      floor: '1er',
      area: 40,
      sensors: ['3'],
      equipment: []
    },
    {
      id: '3',
      name: 'Hall',
      floor: 'RDC',
      area: 60,
      sensors: ['4'],
      equipment: ['2']
    }
  ]);

  // Simulation des données temps réel
  useEffect(() => {
    const interval = setInterval(() => {
      setSensors(prev => prev.map(sensor => ({
        ...sensor,
        value: sensor.value + (Math.random() - 0.5) * 2,
        lastUpdate: new Date()
      })));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const updateSensor = (id: string, updates: Partial<Sensor>) => {
    setSensors(prev => prev.map(sensor => 
      sensor.id === id ? { ...sensor, ...updates } : sensor
    ));
  };

  const updateEquipment = (id: string, updates: Partial<Equipment>) => {
    setEquipment(prev => prev.map(item => 
      item.id === id ? { ...item, ...updates, lastUpdate: new Date() } : item
    ));
  };

  const acknowledgeAlert = (id: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === id ? { ...alert, acknowledged: true } : alert
    ));
  };

  const addRoom = (room: Omit<Room, 'id'>) => {
    setRooms(prev => [...prev, { ...room, id: Date.now().toString() }]);
  };

  const addSensor = (sensor: Omit<Sensor, 'id'>) => {
    setSensors(prev => [...prev, { ...sensor, id: Date.now().toString(), lastUpdate: new Date() }]);
  };

  const addEquipment = (equip: Omit<Equipment, 'id'>) => {
    setEquipment(prev => [...prev, { ...equip, id: Date.now().toString(), lastUpdate: new Date() }]);
  };

  return (
    <DataContext.Provider value={{
      sensors,
      equipment,
      alerts,
      rooms,
      updateSensor,
      updateEquipment,
      acknowledgeAlert,
      addRoom,
      addSensor,
      addEquipment
    }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};