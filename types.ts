
export enum UserRole {
  USER = 'user',
  HOSPITAL = 'hospital',
  AMBULANCE = 'ambulance',
  POLICE = 'police',
  ADMIN = 'admin'
}

export enum ImpactLevel {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH'
}

export enum AlertStatus {
  NEW = 'New',
  VIEWED = 'Viewed',
  RESPONDED = 'Responded',
  CLOSED = 'Closed'
}

export interface EmergencyContact {
  name: string;
  phone: string;
}

export interface UserProfile {
  uid: string;
  username: string;
  email: string;
  phone: string;
  role: UserRole;
  address?: string;
  bloodGroup?: string;
  emergencyContacts?: EmergencyContact[];
  // Role specific fields
  hospitalRegNo?: string;
  hospitalName?: string;
  hospitalLocation?: string;
  driverName?: string;
  driverContact?: string;
  driverLocation?: { lat: number; lng: number };
  stationId?: string;
  stationName?: string;
  stationLocation?: string;
  stationContact?: string;
}

export interface AccidentAlert {
  id: string;
  userId: string;
  userName: string;
  helmetId: string;
  timestamp: number;
  latitude: number;
  longitude: number;
  impact: ImpactLevel;
  status: AlertStatus;
  bloodGroup?: string;
  viewedBy: UserRole[];
  notes?: string;
}

export interface IoTData {
  helmet_id: string;
  user_id: string;
  accident: boolean;
  latitude: number;
  longitude: number;
  impact: ImpactLevel;
  time: string;
}
