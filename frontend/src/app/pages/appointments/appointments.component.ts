import { CommonModule, DatePipe } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Appointment } from '../../models/appointment.model';
import { AppointmentService } from '../../services/appointment.service';

@Component({
  selector: 'app-appointments',
  standalone: true,
  imports: [CommonModule, DatePipe, RouterLink],
  templateUrl: './appointments.component.html',
  styleUrls: ['./appointments.component.css'],
})
export class AppointmentsComponent implements OnInit {
  private readonly appointmentService = inject(AppointmentService);

  appointments: Appointment[] = [];
  isLoading = false;
  message = '';
  error = '';

  ngOnInit(): void {
    this.loadAppointments();
  }

  loadAppointments(): void {
    this.isLoading = true;
    this.appointmentService.list().subscribe({
      next: (appointments) => {
        this.appointments = appointments;
        this.isLoading = false;
      },
      error: () => {
        this.error = 'No se pudo conectar con la API. Verifica que el backend este ejecutandose.';
        this.isLoading = false;
      },
    });
  }

  cancel(appointment: Appointment): void {
    this.clearAlerts();

    if (!confirm(`Deseas cancelar la cita de ${appointment.patientName}?`)) {
      return;
    }

    this.appointmentService.cancel(appointment.id).subscribe({
      next: () => {
        this.message = 'Cita cancelada correctamente.';
        this.loadAppointments();
      },
      error: (response) => {
        this.error = response.error?.message ?? 'No fue posible cancelar la cita.';
      },
    });
  }

  getDoctorLabel(appointment: Appointment): string {
    return appointment.doctor
      ? `${appointment.doctor.name} - ${appointment.doctor.room}`
      : 'Medico no disponible';
  }

  private clearAlerts(): void {
    this.message = '';
    this.error = '';
  }
}
