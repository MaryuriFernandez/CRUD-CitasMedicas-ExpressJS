import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Appointment, AppointmentRequest } from '../../models/appointment.model';
import { Doctor } from '../../models/doctor.model';
import { AppointmentService } from '../../services/appointment.service';
import { DoctorService } from '../../services/doctor.service';

@Component({
  selector: 'app-appointment-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './appointment-form.component.html',
  styleUrls: ['./appointment-form.component.css'],
})
export class AppointmentFormComponent implements OnInit {
  private readonly formBuilder = inject(FormBuilder);
  private readonly appointmentService = inject(AppointmentService);
  private readonly doctorService = inject(DoctorService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  doctors: Doctor[] = [];
  appointmentId: string | null = null;
  isLoading = false;
  error = '';
  minimumStartAt = this.getTomorrowDatetimeLocal();

  readonly appointmentForm = this.formBuilder.nonNullable.group({
    patientName: ['', [Validators.required, Validators.minLength(3)]],
    patientDocument: ['', [Validators.required, Validators.minLength(5)]],
    doctorId: ['', Validators.required],
    startAt: ['', Validators.required],
  });

  get isEditing(): boolean {
    return Boolean(this.appointmentId);
  }

  ngOnInit(): void {
    this.appointmentId = this.route.snapshot.paramMap.get('id');
    this.loadFormData();
  }

  loadFormData(): void {
    this.isLoading = true;

    this.doctorService.list().subscribe({
      next: (doctors) => {
        this.doctors = doctors;
        this.loadAppointmentForEdit();
      },
      error: () => {
        this.error = 'No fue posible cargar los datos del formulario.';
        this.isLoading = false;
      },
    });
  }

  private loadAppointmentForEdit(): void {
    if (!this.appointmentId) {
      this.isLoading = false;
      return;
    }

    this.appointmentService.getById(this.appointmentId).subscribe({
      next: (appointment) => {
        this.fillForm(appointment);
        this.isLoading = false;
      },
      error: () => {
        this.error = 'No fue posible cargar la cita seleccionada.';
        this.isLoading = false;
      },
    });
  }

  save(): void {
    this.error = '';

    if (this.appointmentForm.invalid) {
      this.appointmentForm.markAllAsTouched();
      this.error = 'Completa los campos obligatorios.';
      return;
    }

    const payload = this.toRequest();
    const request$ = this.appointmentId
      ? this.appointmentService.update(this.appointmentId, payload)
      : this.appointmentService.create(payload);

    request$.subscribe({
      next: () => this.router.navigate(['/appointments']),
      error: (response) => {
        this.error = response.error?.message ?? 'No fue posible guardar la cita.';
      },
    });
  }

  private toRequest(): AppointmentRequest {
    const value = this.appointmentForm.getRawValue();

    return {
      ...value,
      startAt: new Date(value.startAt).toISOString(),
    };
  }

  private fillForm(appointment: Appointment): void {
    this.appointmentForm.setValue({
      patientName: appointment.patientName,
      patientDocument: appointment.patientDocument,
      doctorId: appointment.doctorId,
      startAt: this.toDatetimeLocal(appointment.startAt),
    });
  }

  private toDatetimeLocal(isoDate: string): string {
    const date = new Date(isoDate);
    const offsetDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
    return offsetDate.toISOString().slice(0, 16);
  }

  private getTomorrowDatetimeLocal(): string {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);
    return this.toDatetimeLocal(tomorrow.toISOString());
  }
}
