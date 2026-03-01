export type UserRole = 'admin' | 'doctor' | 'receptionist' | 'patient';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  subscriptionPlan?: 'free' | 'pro';
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  contact: string;
  email: string;
  createdBy: string;
  createdAt: string;
  bloodGroup?: string;
  address?: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  reason?: string;
}

export interface Prescription {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  medicines: Medicine[];
  instructions: string;
  createdAt: string;
}

export interface Medicine {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
}

export interface DiagnosisLog {
  id: string;
  patientId: string;
  symptoms: string[];
  aiResponse: string;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  suggestedTests: string[];
  possibleConditions: string[];
  createdAt: string;
}

export interface AnalyticsData {
  totalPatients: number;
  totalDoctors: number;
  totalAppointments: number;
  monthlyRevenue: number;
  commonDiagnoses: { name: string; count: number }[];
  appointmentsByMonth: { month: string; count: number }[];
  patientsByGender: { gender: string; count: number }[];
}
