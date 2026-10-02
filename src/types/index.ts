export type SystemNodeId = 
  | 'restaurant-os'
  | 'inventory-intel'
  | 'enterprise-erp'
  | 'voice-ai'
  | 'predictive-ml'
  | 'digital-platforms'
  | 'omni-automation';

export interface SystemNode {
  id: SystemNodeId;
  name: string;
  category: string;
  tagline: string;
  description: string;
  capabilities: string[];
  metrics: { label: string; value: string; detail?: string }[];
  connectedTo: SystemNodeId[];
  color: string;
  status: 'nominal' | 'active' | 'syncing';
}

export interface PosTable {
  id: string;
  name: string;
  capacity: number;
  status: 'occupied' | 'billing' | 'available' | 'reserved';
  activeBill: number;
  guests: number;
  currentOrders: { id: string; name: string; quantity: number; price: number; ingredients: { name: string; deduct: number; unit: string }[] }[];
}

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  currentStock: number;
  unit: string;
  threshold: number;
  status: 'optimal' | 'low' | 'reordering';
}

export interface LiveNotification {
  id: string;
  timestamp: string;
  source: 'Restaurant OS' | 'Inventory' | 'Voice AI' | 'ERP' | 'Security';
  message: string;
  region: 'India' | 'Nepal' | 'Global';
  type: 'info' | 'success' | 'warning';
  read: boolean;
}

export interface VoiceScenario {
  id: string;
  title: string;
  location: string;
  language: string;
  audioDuration: string;
  transcript: string;
  intent: string;
  entities: { key: string; value: string }[];
  systemAction: string;
  response: string;
}

export interface CityNode {
  id: string;
  name: string;
  country: 'India' | 'Nepal';
  lat: number;
  lng: number;
  x: number; // percentage in visualization
  y: number; // percentage in visualization
  activeTerminals: number;
  latencyMs: number;
  currency: string;
}

export interface ContactInquiry {
  solution: string;
  region: string;
  scale: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  message: string;
}
