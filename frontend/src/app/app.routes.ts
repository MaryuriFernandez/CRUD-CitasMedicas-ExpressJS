import { Routes } from '@angular/router';
import { AppointmentsComponent } from './pages/appointments/appointments.component';
import { AppointmentFormComponent } from './pages/appointment-form/appointment-form.component';

export const routes: Routes = [
  { path: '', redirectTo: 'appointments', pathMatch: 'full' },
  { path: 'appointments', component: AppointmentsComponent },
  { path: 'appointments/new', component: AppointmentFormComponent },
  { path: 'appointments/:id/edit', component: AppointmentFormComponent },
  { path: '**', redirectTo: '' },
];
