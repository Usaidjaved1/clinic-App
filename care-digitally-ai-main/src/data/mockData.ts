import { Patient, Appointment, Prescription, DiagnosisLog, User, AnalyticsData } from '@/types/clinic';

export const mockUsers: User[] = [
  { id: '1', name: 'Dr. Admin', email: 'admin@medisync.com', role: 'admin', subscriptionPlan: 'pro' },
  { id: '2', name: 'Dr. Sarah Ahmed', email: 'sarah@medisync.com', role: 'doctor' },
  { id: '3', name: 'Dr. Ali Khan', email: 'ali@medisync.com', role: 'doctor' },
  { id: '4', name: 'Ayesha Receptionist', email: 'ayesha@medisync.com', role: 'receptionist' },
  { id: '5', name: 'Ahmed Patient', email: 'ahmed@email.com', role: 'patient' },
];

export const mockPatients: Patient[] = [
  { id: 'p1', name: 'Ahmed Raza', age: 34, gender: 'Male', contact: '+92-321-1234567', email: 'ahmed@email.com', createdBy: '4', createdAt: '2026-02-15', bloodGroup: 'A+', address: 'Lahore, Pakistan' },
  { id: 'p2', name: 'Fatima Bibi', age: 28, gender: 'Female', contact: '+92-300-9876543', email: 'fatima@email.com', createdBy: '4', createdAt: '2026-02-10', bloodGroup: 'B+', address: 'Karachi, Pakistan' },
  { id: 'p3', name: 'Hassan Ali', age: 45, gender: 'Male', contact: '+92-333-5551234', email: 'hassan@email.com', createdBy: '4', createdAt: '2026-01-20', bloodGroup: 'O+', address: 'Islamabad, Pakistan' },
  { id: 'p4', name: 'Zainab Noor', age: 22, gender: 'Female', contact: '+92-312-7778899', email: 'zainab@email.com', createdBy: '4', createdAt: '2026-02-01', bloodGroup: 'AB-', address: 'Rawalpindi, Pakistan' },
  { id: 'p5', name: 'Usman Tariq', age: 55, gender: 'Male', contact: '+92-345-1112233', email: 'usman@email.com', createdBy: '4', createdAt: '2026-01-15', bloodGroup: 'A-', address: 'Faisalabad, Pakistan' },
];

export const mockAppointments: Appointment[] = [
  { id: 'a1', patientId: 'p1', patientName: 'Ahmed Raza', doctorId: '2', doctorName: 'Dr. Sarah Ahmed', date: '2026-02-28', time: '09:00', status: 'confirmed', reason: 'Fever & cough' },
  { id: 'a2', patientId: 'p2', patientName: 'Fatima Bibi', doctorId: '2', doctorName: 'Dr. Sarah Ahmed', date: '2026-02-28', time: '10:30', status: 'pending', reason: 'Follow-up' },
  { id: 'a3', patientId: 'p3', patientName: 'Hassan Ali', doctorId: '3', doctorName: 'Dr. Ali Khan', date: '2026-02-28', time: '11:00', status: 'completed', reason: 'Blood pressure check' },
  { id: 'a4', patientId: 'p4', patientName: 'Zainab Noor', doctorId: '3', doctorName: 'Dr. Ali Khan', date: '2026-03-01', time: '14:00', status: 'confirmed', reason: 'Skin allergy' },
  { id: 'a5', patientId: 'p5', patientName: 'Usman Tariq', doctorId: '2', doctorName: 'Dr. Sarah Ahmed', date: '2026-03-01', time: '15:30', status: 'pending', reason: 'Diabetes consultation' },
];

export const mockPrescriptions: Prescription[] = [
  {
    id: 'rx1', patientId: 'p1', patientName: 'Ahmed Raza', doctorId: '2', doctorName: 'Dr. Sarah Ahmed',
    medicines: [
      { name: 'Paracetamol', dosage: '500mg', frequency: 'Twice daily', duration: '5 days' },
      { name: 'Amoxicillin', dosage: '250mg', frequency: 'Three times daily', duration: '7 days' },
    ],
    instructions: 'Take medicines after meals. Drink plenty of fluids. Rest for 3 days.',
    createdAt: '2026-02-25',
  },
  {
    id: 'rx2', patientId: 'p3', patientName: 'Hassan Ali', doctorId: '3', doctorName: 'Dr. Ali Khan',
    medicines: [
      { name: 'Amlodipine', dosage: '5mg', frequency: 'Once daily', duration: '30 days' },
      { name: 'Losartan', dosage: '50mg', frequency: 'Once daily', duration: '30 days' },
    ],
    instructions: 'Monitor BP daily. Reduce salt intake. Follow up in 1 month.',
    createdAt: '2026-02-28',
  },
];

export const mockDiagnosisLogs: DiagnosisLog[] = [
  {
    id: 'd1', patientId: 'p1', symptoms: ['Fever', 'Cough', 'Sore throat'],
    aiResponse: 'Based on the symptoms, this could be an upper respiratory tract infection. Recommend CBC test and throat culture.',
    riskLevel: 'medium', suggestedTests: ['CBC', 'Throat Culture', 'CRP'],
    possibleConditions: ['Upper Respiratory Infection', 'Pharyngitis', 'Common Cold'],
    createdAt: '2026-02-25',
  },
  {
    id: 'd2', patientId: 'p3', symptoms: ['Headache', 'Dizziness', 'Blurred vision'],
    aiResponse: 'Symptoms suggest hypertensive crisis. Immediate BP monitoring recommended. Consider emergency assessment if BP > 180/120.',
    riskLevel: 'high', suggestedTests: ['BP Monitoring', 'ECG', 'Renal Function Test'],
    possibleConditions: ['Hypertensive Crisis', 'Migraine', 'Vertigo'],
    createdAt: '2026-02-28',
  },
];

export const mockAnalytics: AnalyticsData = {
  totalPatients: 156,
  totalDoctors: 8,
  totalAppointments: 342,
  monthlyRevenue: 485000,
  commonDiagnoses: [
    { name: 'Flu/Cold', count: 45 },
    { name: 'Hypertension', count: 38 },
    { name: 'Diabetes', count: 32 },
    { name: 'Skin Allergy', count: 24 },
    { name: 'Gastritis', count: 18 },
  ],
  appointmentsByMonth: [
    { month: 'Sep', count: 42 },
    { month: 'Oct', count: 55 },
    { month: 'Nov', count: 48 },
    { month: 'Dec', count: 62 },
    { month: 'Jan', count: 58 },
    { month: 'Feb', count: 77 },
  ],
  patientsByGender: [
    { gender: 'Male', count: 89 },
    { gender: 'Female', count: 63 },
    { gender: 'Other', count: 4 },
  ],
};
