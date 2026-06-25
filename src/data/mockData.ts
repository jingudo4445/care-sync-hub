export interface Hospital {
  id: string;
  name: string;
  address: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  hospitalId: string;
  availability: string[]; // e.g., ["09:00", "10:00"]
}

export interface Drug {
  id: string;
  name: string;
  price: number;
  pharmacyId: string;
  available: boolean;
}

export interface Pharmacy {
  id: string;
  name: string;
  address: string;
  rating: number;
}

export interface Appointment {
  id: string;
  patientName: string;
  doctorId: string;
  date: string;
  time: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  diagnosis?: string;
  prescription?: string[]; // IDs of drugs
}

export interface Prescription {
  id: string;
  appointmentId: string;
  patientName: string;
  drugs: string[]; // names or IDs
  date: string;
}

export const hospitals: Hospital[] = [
  { id: 'h1', name: 'City Central Hospital', address: '123 Main St, Metro City' },
  { id: 'h2', name: 'Green Valley Medical', address: '456 Oak Rd, Suburbia' },
  { id: 'h3', name: 'St. Jude Healthcare', address: '789 Pine Ave, Uptown' },
];

export const doctors: Doctor[] = [
  { id: 'd1', name: 'Dr. Sarah Wilson', specialty: 'General Physician', hospitalId: 'h1', availability: ['09:00', '10:30', '14:00'] },
  { id: 'd2', name: 'Dr. James Chen', specialty: 'Pediatrician', hospitalId: 'h1', availability: ['08:00', '11:00', '15:30'] },
  { id: 'd3', name: 'Dr. Elena Rodriguez', specialty: 'Cardiologist', hospitalId: 'h2', availability: ['10:00', '13:00', '16:00'] },
  { id: 'd4', name: 'Dr. Michael Brown', specialty: 'Dermatologist', hospitalId: 'h3', availability: ['09:30', '12:00', '14:30'] },
];

export const pharmacies: Pharmacy[] = [
  { id: 'p1', name: 'MedLife Pharmacy', address: '101 Wellness Blvd', rating: 4.8 },
  { id: 'p2', name: 'CureAll Drugs', address: '202 Health Lane', rating: 4.5 },
  { id: 'p3', name: 'PharmaPlus', address: '303 Care Street', rating: 4.2 },
];

export const drugs: Drug[] = [
  { id: 'dr1', name: 'Paracetamol', price: 5.50, pharmacyId: 'p1', available: true },
  { id: 'dr2', name: 'Amoxicillin', price: 12.00, pharmacyId: 'p1', available: true },
  { id: 'dr3', name: 'Paracetamol', price: 4.90, pharmacyId: 'p2', available: true },
  { id: 'dr4', name: 'Lisinopril', price: 15.00, pharmacyId: 'p2', available: true },
  { id: 'dr5', name: 'Amoxicillin', price: 11.50, pharmacyId: 'p3', available: false },
  { id: 'dr6', name: 'Lisinopril', price: 14.50, pharmacyId: 'p3', available: true },
];
