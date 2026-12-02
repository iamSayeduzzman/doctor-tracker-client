export interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
}

export interface Doctor {
  _id: string;
  name: string;
  specialization: string;
  hospital: string;
  phone: string;
  email: string;
  patientCount?: number;
  createdAt: string;
  updatedAt: string;
}

export interface Patient {
  _id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  phone: string;
  condition: string;
  doctor: Doctor | string;
  visitDate: string;
  notes?: string;
  createdAt: string;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface DashboardStats {
  summary: {
    totalDoctors: number;
    totalPatients: number;
    avgPatientsPerDoctor: number;
  };
  patientsPerDoctor: {
    doctorId: string;
    name: string;
    specialization: string;
    patients: number;
  }[];
  dateStats: {
    date: string;
    patients: number;
  }[];
  conditionStats: {
    condition: string;
    count: number;
  }[];
}