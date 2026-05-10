import { Doctor } from './doctor.model';

export type AppointmentStatus = 'AGENDADA' | 'CANCELADA';

export interface Appointment {
  id: string;
  patientName: string;
  patientDocument: string;
  doctorId: string;
  specialty: string;
  startAt: string;
  status: AppointmentStatus;
  createdAt: string;
  updatedAt: string;
  doctor?: Doctor;
}

export interface AppointmentRequest {
  patientName: string;
  patientDocument: string;
  doctorId: string;
  startAt: string;
}
