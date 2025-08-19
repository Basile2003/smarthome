import React, { useEffect, useMemo, useState } from "react";
import { Plus, X } from "lucide-react";

/** =========================
 *  Types
 *  ========================= */
interface Room {
  id: number;
  name: string;
  floor: string;
  area: number;
}

interface Sensor {
  id: number;
  name: string;
  type: string;
  unit?: string;
  value?: number;
  status?: "active" | "inactive" | "error";
  minThreshold?: number;
  maxThreshold?: number;
  room_id: number;
}

interface Equipment {
  id: number;
  name: string;
  type: string;
  status: "on" | "off";
  room_id: number;
}

interface User {
  id: number;
  username: string;
  role: "admin" | "user";
  email: string;
  created_at?: string;
}

/** =========================
 *  Helpers
 *  ========================= */
const API_BASE = "http://localhost:3001";

function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

/** =========================
 *  Modals – Rooms
 *  ========================= */
function AddRoomModal({
  isOpen,
  onClose,
  onSubmit,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Omit<Room, "id">) => void;
}) {
  const [formData, setFormData] = useState<Omit<Room, "id">>({
    name: "",
    floor: "",
    area: 0,
  });

  useEffect(() => {
    if (!isOpen) {
      setFormData({ name: "", floor: "", area: 0 });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.floor.trim() || !formData.area) return;
    onSubmit(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-600/50">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Ajouter une Salle</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="h-5 w-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Nom</label>
            <input
              className="w-full rounded-lg border px-3 py-2"
              value={formData.name}
              onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Étage</label>
            <input
              className="w-full rounded-lg border px-3 py-2"
              value={formData.floor}
              onChange={(e) => setFormData((p) => ({ ...p, floor: e.target.value }))}
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Surface (m²)</label>
            <input
              type="number"
              min={1}
              className="w-full rounded-lg border px-3 py-2"
              value={formData.area || ""}
              onChange={(e) =>
                setFormData((p) => ({ ...p, area: parseInt(e.target.value || "0", 10) }))
              }
              required
            />
          </div>
          <div className="flex justify-end gap-3">
            <button type="button" onClick={onClose} className="rounded-lg border px-4 py-2">
              Annuler
            </button>
            <button type="submit" className="rounded-lg bg-blue-600 px-4 py-2 text-white">
              Ajouter
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function EditRoomModal({
  isOpen,
  onClose,
  onSubmit,
  initial,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Omit<Room, "id">) => void;
  initial: Room | null;
}) {
  const [formData, setFormData] = useState<Omit<Room, "id">>({
    name: "",
    floor: "",
    area: 0,
  });

  useEffect(() => {
    if (initial) {
      setFormData({ name: initial.name, floor: initial.floor, area: initial.area });
    }
  }, [initial]);

  if (!isOpen || !initial) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-600/50">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Modifier la Salle</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="h-5 w-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Nom</label>
            <input
              className="w-full rounded-lg border px-3 py-2"
              value={formData.name}
              onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Étage</label>
            <input
              className="w-full rounded-lg border px-3 py-2"
              value={formData.floor}
              onChange={(e) => setFormData((p) => ({ ...p, floor: e.target.value }))}
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Surface (m²)</label>
            <input
              type="number"
              min={1}
              className="w-full rounded-lg border px-3 py-2"
              value={formData.area || ""}
              onChange={(e) =>
                setFormData((p) => ({ ...p, area: parseInt(e.target.value || "0", 10) }))
              }
              required
            />
          </div>
          <div className="flex justify-end gap-3">
            <button type="button" onClick={onClose} className="rounded-lg border px-4 py-2">
              Annuler
            </button>
            <button type="submit" className="rounded-lg bg-blue-600 px-4 py-2 text-white">
              Enregistrer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/** =========================
 *  Modals – Sensors
 *  ========================= */
function AddSensorModal({
  isOpen,
  onClose,
  onSubmit,
  rooms,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Omit<Sensor, "id">) => void;
  rooms: Room[];
}) {
  const defaultRoomId = rooms[0]?.id || 0;
  const [formData, setFormData] = useState<Omit<Sensor, "id">>({
    name: "",
    type: "temperature",
    room_id: defaultRoomId,
    minThreshold: undefined,
    maxThreshold: undefined,
    unit: undefined,
    value: undefined,
    status: undefined,
  });

  useEffect(() => {
    if (!isOpen) {
      setFormData({
        name: "",
        type: "temperature",
        room_id: rooms[0]?.id || 0,
        minThreshold: undefined,
        maxThreshold: undefined,
        unit: undefined,
        value: undefined,
        status: undefined,
      });
    } else if (rooms.length && !formData.room_id) {
      setFormData((p) => ({ ...p, room_id: rooms[0].id }));
    }
  }, [isOpen, rooms]);

  if (!isOpen) return null;

  const sensorTypes = [
    { value: "temperature", label: "Température" },
    { value: "humidity", label: "Humidité" },
    { value: "co2", label: "CO₂" },
    { value: "light", label: "Luminosité" },
    { value: "noise", label: "Bruit" },
    { value: "pressure", label: "Pression" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.room_id) return;
    onSubmit(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-600/50">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Ajouter un Capteur</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="h-5 w-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Nom</label>
            <input
              className="w-full rounded-lg border px-3 py-2"
              value={formData.name}
              onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Type</label>
            <select
              className="w-full rounded-lg border px-3 py-2"
              value={formData.type}
              onChange={(e) => setFormData((p) => ({ ...p, type: e.target.value }))}
            >
              {sensorTypes.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Salle</label>
            <select
              className="w-full rounded-lg border px-3 py-2"
              value={formData.room_id}
              onChange={(e) =>
                setFormData((p) => ({ ...p, room_id: parseInt(e.target.value, 10) }))
              }
            >
              {rooms.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name} ({r.floor})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Seuil min</label>
              <input
                type="number"
                step="0.1"
                className="w-full rounded-lg border px-3 py-2"
                value={formData.minThreshold ?? ""}
                onChange={(e) =>
                  setFormData((p) => ({
                    ...p,
                    minThreshold: e.target.value ? parseFloat(e.target.value) : undefined,
                  }))
                }
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Seuil max</label>
              <input
                type="number"
                step="0.1"
                className="w-full rounded-lg border px-3 py-2"
                value={formData.maxThreshold ?? ""}
                onChange={(e) =>
                  setFormData((p) => ({
                    ...p,
                    maxThreshold: e.target.value ? parseFloat(e.target.value) : undefined,
                  }))
                }
              />
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <button type="button" onClick={onClose} className="rounded-lg border px-4 py-2">
              Annuler
            </button>
            <button type="submit" className="rounded-lg bg-blue-600 px-4 py-2 text-white">
              Ajouter
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function EditSensorModal({
  isOpen,
  onClose,
  onSubmit,
  rooms,
  initial,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Omit<Sensor, "id">) => void;
  rooms: Room[];
  initial: Sensor | null;
}) {
  const [formData, setFormData] = useState<Omit<Sensor, "id">>({
    name: "",
    type: "temperature",
    room_id: 0,
    minThreshold: undefined,
    maxThreshold: undefined,
    unit: undefined,
    value: undefined,
    status: undefined,
  });

  useEffect(() => {
    if (initial) {
      setFormData({
        name: initial.name,
        type: initial.type,
        room_id: initial.room_id,
        minThreshold: initial.minThreshold,
        maxThreshold: initial.maxThreshold,
        unit: initial.unit,
        value: initial.value,
        status: initial.status,
      });
    }
  }, [initial]);

  if (!isOpen || !initial) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-600/50">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Modifier le Capteur</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="h-5 w-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Nom</label>
            <input
              className="w-full rounded-lg border px-3 py-2"
              value={formData.name}
              onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Type</label>
            <select
              className="w-full rounded-lg border px-3 py-2"
              value={formData.type}
              onChange={(e) => setFormData((p) => ({ ...p, type: e.target.value }))}
            >
              <option value="temperature">Température</option>
              <option value="humidity">Humidité</option>
              <option value="co2">CO₂</option>
              <option value="light">Luminosité</option>
              <option value="noise">Bruit</option>
              <option value="pressure">Pression</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Salle</label>
            <select
              className="w-full rounded-lg border px-3 py-2"
              value={formData.room_id}
              onChange={(e) =>
                setFormData((p) => ({ ...p, room_id: parseInt(e.target.value, 10) }))
              }
            >
              {rooms.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name} ({r.floor})
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Seuil min</label>
              <input
                type="number"
                step="0.1"
                className="w-full rounded-lg border px-3 py-2"
                value={formData.minThreshold ?? ""}
                onChange={(e) =>
                  setFormData((p) => ({
                    ...p,
                    minThreshold: e.target.value ? parseFloat(e.target.value) : undefined,
                  }))
                }
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Seuil max</label>
              <input
                type="number"
                step="0.1"
                className="w-full rounded-lg border px-3 py-2"
                value={formData.maxThreshold ?? ""}
                onChange={(e) =>
                  setFormData((p) => ({
                    ...p,
                    maxThreshold: e.target.value ? parseFloat(e.target.value) : undefined,
                  }))
                }
              />
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <button type="button" onClick={onClose} className="rounded-lg border px-4 py-2">
              Annuler
            </button>
            <button type="submit" className="rounded-lg bg-blue-600 px-4 py-2 text-white">
              Enregistrer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/** =========================
 *  Modals – Equipment
 *  ========================= */
function AddEquipmentModal({
  isOpen,
  onClose,
  onSubmit,
  rooms,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Omit<Equipment, "id">) => void;
  rooms: Room[];
}) {
  const [formData, setFormData] = useState<Omit<Equipment, "id">>({
    name: "",
    type: "éclairage",
    status: "off",
    room_id: rooms[0]?.id || 0,
  });

  useEffect(() => {
    if (!isOpen) {
      setFormData({ name: "", type: "éclairage", status: "off", room_id: rooms[0]?.id || 0 });
    } else if (rooms.length && !formData.room_id) {
      setFormData((p) => ({ ...p, room_id: rooms[0].id }));
    }
  }, [isOpen, rooms]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-600/50">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Ajouter un Équipement</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="h-5 w-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Nom</label>
            <input
              className="w-full rounded-lg border px-3 py-2"
              value={formData.name}
              onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Type</label>
            <input
              className="w-full rounded-lg border px-3 py-2"
              value={formData.type}
              onChange={(e) => setFormData((p) => ({ ...p, type: e.target.value }))}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Statut</label>
              <select
                className="w-full rounded-lg border px-3 py-2"
                value={formData.status}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, status: e.target.value as "on" | "off" }))
                }
              >
                <option value="on">ON</option>
                <option value="off">OFF</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Salle</label>
              <select
                className="w-full rounded-lg border px-3 py-2"
                value={formData.room_id}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, room_id: parseInt(e.target.value, 10) }))
                }
              >
                {rooms.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} ({r.floor})
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <button type="button" onClick={onClose} className="rounded-lg border px-4 py-2">
              Annuler
            </button>
            <button type="submit" className="rounded-lg bg-blue-600 px-4 py-2 text-white">
              Ajouter
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function EditEquipmentModal({
  isOpen,
  onClose,
  onSubmit,
  rooms,
  initial,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Omit<Equipment, "id">) => void;
  rooms: Room[];
  initial: Equipment | null;
}) {
  const [formData, setFormData] = useState<Omit<Equipment, "id">>({
    name: "",
    type: "éclairage",
    status: "off",
    room_id: 0,
  });

  useEffect(() => {
    if (initial) {
      setFormData({
        name: initial.name,
        type: initial.type,
        status: initial.status,
        room_id: initial.room_id,
      });
    }
  }, [initial]);

  if (!isOpen || !initial) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-600/50">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Modifier l'Équipement</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="h-5 w-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Nom</label>
            <input
              className="w-full rounded-lg border px-3 py-2"
              value={formData.name}
              onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Type</label>
            <input
              className="w-full rounded-lg border px-3 py-2"
              value={formData.type}
              onChange={(e) => setFormData((p) => ({ ...p, type: e.target.value }))}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Statut</label>
              <select
                className="w-full rounded-lg border px-3 py-2"
                value={formData.status}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, status: e.target.value as "on" | "off" }))
                }
              >
                <option value="on">ON</option>
                <option value="off">OFF</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Salle</label>
              <select
                className="w-full rounded-lg border px-3 py-2"
                value={formData.room_id}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, room_id: parseInt(e.target.value, 10) }))
                }
              >
                {rooms.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} ({r.floor})
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <button type="button" onClick={onClose} className="rounded-lg border px-4 py-2">
              Annuler
            </button>
            <button type="submit" className="rounded-lg bg-blue-600 px-4 py-2 text-white">
              Enregistrer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/** =========================
 *  Modals – Users
 *  ========================= */
function AddUserModal({
  isOpen,
  onClose,
  onSubmit,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { username: string; email: string; role: string; password: string }) => void;
}) {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    role: "user",
    password: "",
  });

  useEffect(() => {
    if (!isOpen) {
      setFormData({ username: "", email: "", role: "user", password: "" });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData); // backend hash
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-600/50">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Ajouter un Utilisateur</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="h-5 w-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Nom d'utilisateur</label>
            <input
              className="w-full rounded-lg border px-3 py-2"
              value={formData.username}
              onChange={(e) => setFormData((p) => ({ ...p, username: e.target.value }))}
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              className="w-full rounded-lg border px-3 py-2"
              value={formData.email}
              onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Rôle</label>
            <select
              className="w-full rounded-lg border px-3 py-2"
              value={formData.role}
              onChange={(e) => setFormData((p) => ({ ...p, role: e.target.value }))}
            >
              <option value="user">user</option>
              <option value="admin">admin</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Mot de passe</label>
            <input
              type="password"
              className="w-full rounded-lg border px-3 py-2"
              value={formData.password}
              onChange={(e) => setFormData((p) => ({ ...p, password: e.target.value }))}
              required
            />
          </div>
          <div className="flex justify-end gap-3">
            <button type="button" onClick={onClose} className="rounded-lg border px-4 py-2">
              Annuler
            </button>
            <button type="submit" className="rounded-lg bg-blue-600 px-4 py-2 text-white">
              Ajouter
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function EditUserModal({
  isOpen,
  onClose,
  onSubmit,
  initial,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { username: string; email: string; role: string; password?: string }) => void;
  initial: User | null;
}) {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    role: "user",
    password: "",
  });

  useEffect(() => {
    if (initial) {
      setFormData({
        username: initial.username,
        email: initial.email,
        role: initial.role,
        password: "",
      });
    }
  }, [initial]);

  if (!isOpen || !initial) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: { username: string; email: string; role: string; password?: string } = {
      username: formData.username,
      email: formData.email,
      role: formData.role,
    };
    if (formData.password.trim()) payload.password = formData.password; // sinon backend ne change pas
    onSubmit(payload);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-600/50">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Modifier l’Utilisateur</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="h-5 w-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Nom d'utilisateur</label>
            <input
              className="w-full rounded-lg border px-3 py-2"
              value={formData.username}
              onChange={(e) => setFormData((p) => ({ ...p, username: e.target.value }))}
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              className="w-full rounded-lg border px-3 py-2"
              value={formData.email}
              onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Rôle</label>
            <select
              className="w-full rounded-lg border px-3 py-2"
              value={formData.role}
              onChange={(e) => setFormData((p) => ({ ...p, role: e.target.value }))}
            >
              <option value="user">user</option>
              <option value="admin">admin</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Mot de passe (laisser vide pour ne pas changer)
            </label>
            <input
              type="password"
              className="w-full rounded-lg border px-3 py-2"
              value={formData.password}
              onChange={(e) => setFormData((p) => ({ ...p, password: e.target.value }))}
            />
          </div>
          <div className="flex justify-end gap-3">
            <button type="button" onClick={onClose} className="rounded-lg border px-4 py-2">
              Annuler
            </button>
            <button type="submit" className="rounded-lg bg-blue-600 px-4 py-2 text-white">
              Enregistrer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/** =========================
 *  Main Page
 *  ========================= */
type TabKey = "rooms" | "sensors" | "equipment" | "users";

const Administration: React.FC = () => {
  /** Tabs */
  const [activeTab, setActiveTab] = useState<TabKey>("rooms");

  /** Data */
  const [rooms, setRooms] = useState<Room[]>([]);
  const [sensors, setSensors] = useState<Sensor[]>([]);
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [users, setUsers] = useState<User[]>([]);

  /** Rooms Modals */
  const [isAddRoomModalOpen, setIsAddRoomModalOpen] = useState(false);
  const [isEditRoomModalOpen, setIsEditRoomModalOpen] = useState(false);
  const [roomBeingEdited, setRoomBeingEdited] = useState<Room | null>(null);

  /** Sensors Modals */
  const [isAddSensorModalOpen, setIsAddSensorModalOpen] = useState(false);
  const [isEditSensorModalOpen, setIsEditSensorModalOpen] = useState(false);
  const [sensorBeingEdited, setSensorBeingEdited] = useState<Sensor | null>(null);

  /** Equipment Modals */
  const [isAddEquipmentModalOpen, setIsAddEquipmentModalOpen] = useState(false);
  const [isEditEquipmentModalOpen, setIsEditEquipmentModalOpen] = useState(false);
  const [equipmentBeingEdited, setEquipmentBeingEdited] = useState<Equipment | null>(null);

  /** Users Modals */
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
  const [isEditUserModalOpen, setIsEditUserModalOpen] = useState(false);
  const [userBeingEdited, setUserBeingEdited] = useState<User | null>(null);

  /** Load data */
  useEffect(() => {
    (async () => {
      try {
        const [r, s, e, u] = await Promise.all([
          fetch(`${API_BASE}/api/rooms`),
          fetch(`${API_BASE}/api/sensors`),
          fetch(`${API_BASE}/api/equipment`),
          fetch(`${API_BASE}/api/users`),
        ]);
        const [roomsData, sensorsData, equipmentData, usersData] = await Promise.all([
          r.json(),
          s.json(),
          e.json(),
          u.json(),
        ]);
        setRooms(roomsData || []);
        setSensors(sensorsData || []);
        setEquipment(equipmentData || []);
        setUsers(usersData || []);
      } catch (err) {
        console.error("Erreur de chargement:", err);
      }
    })();
  }, []);

  /** =========================
   *  CRUD – Rooms
   *  ========================= */
  const addRoom = async (payload: Omit<Room, "id">) => {
    const res = await fetch(`${API_BASE}/api/rooms`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const created = await res.json();
    setRooms((prev) => [...prev, created]);
  };

  const updateRoom = async (id: number, payload: Omit<Room, "id">) => {
    await fetch(`${API_BASE}/api/rooms/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setRooms((prev) => prev.map((r) => (r.id === id ? { id, ...payload } : r)));
  };

  const deleteRoom = async (id: number) => {
    await fetch(`${API_BASE}/api/rooms/${id}`, { method: "DELETE" });
    setRooms((prev) => prev.filter((r) => r.id !== id));
    // Dé-associer côté front (affichage) capteurs/équipements dont la salle était supprimée
    setSensors((prev) => prev.filter((s) => s.room_id !== id));
    setEquipment((prev) => prev.filter((e) => e.room_id !== id));
  };

  /** =========================
   *  CRUD – Sensors
   *  ========================= */
  const addSensor = async (payload: Omit<Sensor, "id">) => {
    const res = await fetch(`${API_BASE}/api/sensors`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const created = await res.json();
    setSensors((prev) => [...prev, created]);
  };

  const updateSensor = async (id: number, payload: Omit<Sensor, "id">) => {
    await fetch(`${API_BASE}/api/sensors/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setSensors((prev) => prev.map((s) => (s.id === id ? { id, ...payload } as Sensor : s)));
  };

  const deleteSensor = async (id: number) => {
    await fetch(`${API_BASE}/api/sensors/${id}`, { method: "DELETE" });
    setSensors((prev) => prev.filter((s) => s.id !== id));
  };

  /** =========================
   *  CRUD – Equipment
   *  ========================= */
  const addEquipment = async (payload: Omit<Equipment, "id">) => {
    const res = await fetch(`${API_BASE}/api/equipment`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const created = await res.json();
    setEquipment((prev) => [...prev, created]);
  };

  const updateEquipment = async (id: number, payload: Omit<Equipment, "id">) => {
    await fetch(`${API_BASE}/api/equipment/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setEquipment((prev) => prev.map((e) => (e.id === id ? { id, ...payload } as Equipment : e)));
  };

  const deleteEquipment = async (id: number) => {
    await fetch(`${API_BASE}/api/equipment/${id}`, { method: "DELETE" });
    setEquipment((prev) => prev.filter((e) => e.id !== id));
  };

  /** =========================
   *  CRUD – Users
   *  ========================= */
  const addUser = async (payload: {
    username: string;
    email: string;
    role: string;
    password: string;
  }) => {
    const res = await fetch(`${API_BASE}/api/users`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const created = await res.json();
    setUsers((prev) => [...prev, created]);
  };

  const updateUser = async (
    id: number,
    payload: { username: string; email: string; role: string; password?: string }
  ) => {
    await fetch(`${API_BASE}/api/users/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id
          ? {
              ...u,
              username: payload.username,
              email: payload.email,
              role: payload.role as "admin" | "user",
            }
          : u
      )
    );
  };

  const deleteUser = async (id: number) => {
    await fetch(`${API_BASE}/api/users/${id}`, { method: "DELETE" });
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  /** =========================
   *  Derived display helpers
   *  ========================= */
  const roomsById = useMemo(() => {
    const m = new Map<number, Room>();
    rooms.forEach((r) => m.set(r.id, r));
    return m;
  }, [rooms]);

  /** =========================
   *  UI
   *  ========================= */
  return (
    <div className="p-6">
      {/* Tabs header */}
      <div className="mb-6 flex flex-wrap items-center gap-2 border-b pb-2">
        {[
          { key: "rooms", label: "Salles" },
          { key: "sensors", label: "Capteurs" },
          { key: "equipment", label: "Équipements" },
          { key: "users", label: "Utilisateurs" },
        ].map((t) => (
          <button
            key={t.key}
            onClick={() => setActiveTab(t.key as TabKey)}
            className={cx(
              "rounded-lg px-4 py-2 text-sm font-medium",
              activeTab === (t.key as TabKey)
                ? "bg-blue-600 text-white"
                : "text-gray-700 hover:bg-gray-100"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* ROOMS TAB */}
      {activeTab === "rooms" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">Gestion des Salles</h2>
            <button
              onClick={() => setIsAddRoomModalOpen(true)}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              <Plus className="h-5 w-5" />
              <span>Ajouter une salle</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rooms.map((room) => {
              const sensorsCount = sensors.filter((s) => s.room_id === room.id).length;
              const equipmentCount = equipment.filter((e) => e.room_id === room.id).length;
              return (
                <div
                  key={room.id}
                  className="rounded-lg border border-gray-200 bg-gray-50 p-6"
                >
                  <div className="mb-4 flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900">{room.name}</h3>
                      <p className="text-sm text-gray-600">{room.floor}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        className="text-blue-600 hover:text-blue-800"
                        onClick={() => {
                          setRoomBeingEdited(room);
                          setIsEditRoomModalOpen(true);
                        }}
                      >
                        Modifier
                      </button>
                      <button
                        className="text-red-600 hover:text-red-800"
                        onClick={() => deleteRoom(room.id)}
                      >
                        Supprimer
                      </button>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div>Surface: {room.area} m²</div>
                    <div>Capteurs: {sensorsCount}</div>
                    <div>Équipements: {equipmentCount}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SENSORS TAB */}
      {activeTab === "sensors" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">Gestion des Capteurs</h2>
            <button
              onClick={() => setIsAddSensorModalOpen(true)}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              <Plus className="h-5 w-5" />
              <span>Ajouter un capteur</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">
                    Capteur
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">
                    Localisation
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">
                    Valeur
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">
                    Statut
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {sensors.map((sensor) => {
                  const r = roomsById.get(sensor.room_id);
                  return (
                    <tr key={sensor.id}>
                      <td className="whitespace-nowrap px-6 py-4">
                        <div className="text-sm font-medium text-gray-900">{sensor.name}</div>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        <div className="text-sm capitalize text-gray-900">{sensor.type}</div>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        <div className="text-sm text-gray-900">{r?.name ?? "—"}</div>
                        <div className="text-sm text-gray-500">{r?.floor ?? ""}</div>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        <div className="text-sm text-gray-900">
                          {typeof sensor.value === "number" ? sensor.value.toFixed(1) : "—"}{" "}
                          {sensor.unit || ""}
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        <span
                          className={cx(
                            "inline-flex rounded-full px-2 py-1 text-xs font-semibold leading-5",
                            sensor.status === "active"
                              ? "bg-green-100 text-green-800"
                              : sensor.status === "inactive"
                              ? "bg-gray-100 text-gray-800"
                              : sensor.status
                              ? "bg-red-100 text-red-800"
                              : "bg-gray-100 text-gray-800"
                          )}
                        >
                          {sensor.status === "active"
                            ? "Actif"
                            : sensor.status === "inactive"
                            ? "Inactif"
                            : sensor.status
                            ? "Erreur"
                            : "—"}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm font-medium">
                        <button
                          className="mr-3 text-blue-600 hover:text-blue-900"
                          onClick={() => {
                            setSensorBeingEdited(sensor);
                            setIsEditSensorModalOpen(true);
                          }}
                        >
                          Modifier
                        </button>
                        <button
                          className="text-red-600 hover:text-red-900"
                          onClick={() => deleteSensor(sensor.id)}
                        >
                          Supprimer
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* EQUIPMENT TAB */}
      {activeTab === "equipment" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">Gestion des Équipements</h2>
            <button
              onClick={() => setIsAddEquipmentModalOpen(true)}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              <Plus className="h-5 w-5" />
              <span>Ajouter un équipement</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">
                    Équipement
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">
                    Localisation
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">
                    Statut
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {equipment.map((item) => {
                  const r = roomsById.get(item.room_id);
                  return (
                    <tr key={item.id}>
                      <td className="whitespace-nowrap px-6 py-4">
                        <div className="text-sm font-medium text-gray-900">{item.name}</div>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        <div className="text-sm capitalize text-gray-900">{item.type}</div>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        <div className="text-sm text-gray-900">{r?.name ?? "—"}</div>
                        <div className="text-sm text-gray-500">{r?.floor ?? ""}</div>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        <span
                          className={cx(
                            "inline-flex rounded-full px-2 py-1 text-xs font-semibold leading-5",
                            item.status === "on"
                              ? "bg-green-100 text-green-800"
                              : "bg-gray-100 text-gray-800"
                          )}
                        >
                          {item.status === "on" ? "ON" : "OFF"}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm font-medium">
                        <button
                          className="mr-3 text-blue-600 hover:text-blue-900"
                          onClick={() => {
                            setEquipmentBeingEdited(item);
                            setIsEditEquipmentModalOpen(true);
                          }}
                        >
                          Modifier
                        </button>
                        <button
                          className="text-red-600 hover:text-red-900"
                          onClick={() => deleteEquipment(item.id)}
                        >
                          Supprimer
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* USERS TAB */}
      {activeTab === "users" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">Gestion des Utilisateurs</h2>
            <button
              onClick={() => setIsAddUserModalOpen(true)}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              <Plus className="h-5 w-5" />
              <span>Ajouter un utilisateur</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">
                    Nom
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">
                    Rôle
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">
                    Créé le
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {users.map((u) => (
                  <tr key={u.id}>
                    <td className="whitespace-nowrap px-6 py-4">{u.username}</td>
                    <td className="whitespace-nowrap px-6 py-4">{u.email}</td>
                    <td className="whitespace-nowrap px-6 py-4">{u.role}</td>
                    <td className="whitespace-nowrap px-6 py-4">
                      {u.created_at ? new Date(u.created_at).toLocaleString() : "—"}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm font-medium">
                      <button
                        className="mr-3 text-blue-600 hover:text-blue-900"
                        onClick={() => {
                          setUserBeingEdited(u);
                          setIsEditUserModalOpen(true);
                        }}
                      >
                        Modifier
                      </button>
                      <button
                        className="text-red-600 hover:text-red-900"
                        onClick={() => deleteUser(u.id)}
                      >
                        Supprimer
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ---------- Mount Modals ---------- */}
      {/* Rooms */}
      <AddRoomModal
        isOpen={isAddRoomModalOpen}
        onClose={() => setIsAddRoomModalOpen(false)}
        onSubmit={addRoom}
      />
      <EditRoomModal
        isOpen={isEditRoomModalOpen}
        onClose={() => {
          setIsEditRoomModalOpen(false);
          setRoomBeingEdited(null);
        }}
        initial={roomBeingEdited}
        onSubmit={(data) => roomBeingEdited && updateRoom(roomBeingEdited.id, data)}
      />

      {/* Sensors */}
      <AddSensorModal
        isOpen={isAddSensorModalOpen}
        onClose={() => setIsAddSensorModalOpen(false)}
        onSubmit={addSensor}
        rooms={rooms}
      />
      <EditSensorModal
        isOpen={isEditSensorModalOpen}
        onClose={() => {
          setIsEditSensorModalOpen(false);
          setSensorBeingEdited(null);
        }}
        onSubmit={(data) => sensorBeingEdited && updateSensor(sensorBeingEdited.id, data)}
        rooms={rooms}
        initial={sensorBeingEdited}
      />

      {/* Equipment */}
      <AddEquipmentModal
        isOpen={isAddEquipmentModalOpen}
        onClose={() => setIsAddEquipmentModalOpen(false)}
        onSubmit={addEquipment}
        rooms={rooms}
      />
      <EditEquipmentModal
        isOpen={isEditEquipmentModalOpen}
        onClose={() => {
          setIsEditEquipmentModalOpen(false);
          setEquipmentBeingEdited(null);
        }}
        onSubmit={(data) =>
          equipmentBeingEdited && updateEquipment(equipmentBeingEdited.id, data)
        }
        rooms={rooms}
        initial={equipmentBeingEdited}
      />

      {/* Users */}
      <AddUserModal
        isOpen={isAddUserModalOpen}
        onClose={() => setIsAddUserModalOpen(false)}
        onSubmit={addUser}
      />
      <EditUserModal
        isOpen={isEditUserModalOpen}
        onClose={() => {
          setIsEditUserModalOpen(false);
          setUserBeingEdited(null);
        }}
        onSubmit={(data) => userBeingEdited && updateUser(userBeingEdited.id, data)}
        initial={userBeingEdited}
      />
    </div>
  );
};

export default Administration;
