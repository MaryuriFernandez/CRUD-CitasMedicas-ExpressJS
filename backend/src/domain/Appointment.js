const AppError = require('../utils/AppError');
const AppointmentStatus = require('./appointmentStatus');

class Appointment {
  constructor({
    id,
    patientName,
    patientDocument,
    doctorId,
    specialty,
    startAt,
    status,
    createdAt,
    updatedAt,
  }) {
    this.id = id;
    this.patientName = patientName;
    this.patientDocument = patientDocument;
    this.doctorId = doctorId;
    this.specialty = specialty;
    this.startAt = startAt;
    this.status = status;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  static from(data) {
    return new Appointment(data);
  }

  static create({ id, patientName, patientDocument, doctor, startAt, appointments }) {
    const appointment = new Appointment({
      id,
      patientName,
      patientDocument,
      doctorId: doctor.id,
      specialty: doctor.specialty,
      startAt: Appointment.assertValidSlot(startAt),
      status: AppointmentStatus.SCHEDULED,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });

    appointment.assertDateIsFromTomorrow();
    appointment.assertIsNotWeekend();
    appointment.assertIsOutsideWorkingHours();
    Appointment.assertDoctorAvailability(appointments, appointment);
    Appointment.assertUniqueScheduledSpecialty(appointments, appointment);

    return appointment;
  }

  update({ patientName, patientDocument, doctor, startAt, appointments }) {
    const updated = new Appointment({
      ...this,
      patientName: patientName ?? this.patientName,
      patientDocument: patientDocument ?? this.patientDocument,
      doctorId: doctor.id,
      specialty: doctor.specialty,
      startAt: Appointment.assertValidSlot(startAt ?? this.startAt),
      status: AppointmentStatus.SCHEDULED,
      updatedAt: new Date().toISOString(),
    });

    updated.assertDateIsFromTomorrow();
    updated.assertIsNotWeekend();
    updated.assertIsOutsideWorkingHours();
    Appointment.assertDoctorAvailability(appointments, updated, this.id);
    Appointment.assertUniqueScheduledSpecialty(appointments, updated, this.id);

    return updated;
  }

  assertDateIsFromTomorrow(now = new Date()) {
    const appointmentDate = new Date(this.startAt);

    if (Number.isNaN(appointmentDate.getTime())) {
      throw new AppError('La fecha y hora de la cita no es valida.', 400);
    }

    const appointmentDay = Appointment.startOfLocalDay(appointmentDate);
    const tomorrow = Appointment.startOfLocalDay(now);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (appointmentDay < tomorrow) {
      throw new AppError('Solo se pueden agendar citas desde el dia siguiente en adelante.', 409);
    }
  }

  static assertValidSlot(startAt) {
    const date = new Date(startAt);

    if (Number.isNaN(date.getTime())) {
      throw new AppError('La fecha y hora de la cita no es valida.', 400);
    }

    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    const milliseconds = date.getMilliseconds();

    if (![0, 20, 40].includes(minutes) || seconds !== 0 || milliseconds !== 0) {
      throw new AppError('Las citas solo pueden agendarse cada 20 minutos.', 409);
    }

    return date.toISOString();
  }

  static assertDateIsFromTomorrow(startAt, now = new Date()) {
    new Appointment({
      id: 'candidate',
      patientName: '',
      patientDocument: '',
      doctorId: '',
      specialty: '',
      startAt,
      status: AppointmentStatus.SCHEDULED,
      createdAt: '',
      updatedAt: '',
    }).assertDateIsFromTomorrow(now);
  }

  assertIsNotWeekend() {
    const appointmentDate = new Date(this.startAt);

    if (Number.isNaN(appointmentDate.getTime())) {
      throw new AppError('La fecha y hora de la cita no es valida.', 400);
    }

    const day = appointmentDate.getDay();

    if (day === 0 || day === 6) {
      throw new AppError('No se pueden agendar citas los sabados ni domingos.', 409);
    }
  }

  assertIsOutsideWorkingHours() {
    const appointmentDate = new Date(this.startAt);

    if (Number.isNaN(appointmentDate.getTime())) {
      throw new AppError('La fecha y hora de la cita no es valida.', 400);
    }

    const hour = appointmentDate.getHours();
    const minute = appointmentDate.getMinutes();
    const minutesFromStartOfDay = (hour * 60) + minute;
    const workingDayStartsAt = 7 * 60;
    const workingDayEndsAt = 12 * 60;

    if (minutesFromStartOfDay < workingDayStartsAt || minutesFromStartOfDay >= workingDayEndsAt) {
      throw new AppError('Solo se pueden agendar citas dentro del horario laboral de 7:00 a.m. a 12:00 m.', 409);
    }
  }

  static assertIsNotWeekend(startAt) {
    new Appointment({
      id: 'candidate',
      patientName: '',
      patientDocument: '',
      doctorId: '',
      specialty: '',
      startAt,
      status: AppointmentStatus.SCHEDULED,
      createdAt: '',
      updatedAt: '',
    }).assertIsNotWeekend();
  }

  static assertIsOutsideWorkingHours(startAt) {
    new Appointment({
      id: 'candidate',
      patientName: '',
      patientDocument: '',
      doctorId: '',
      specialty: '',
      startAt,
      status: AppointmentStatus.SCHEDULED,
      createdAt: '',
      updatedAt: '',
    }).assertIsOutsideWorkingHours();
  }

  static assertDoctorAvailability(appointments, candidate, ignoredAppointmentId = null) {
    const hasConflict = appointments.some((appointment) => (
      appointment.id !== ignoredAppointmentId
      && appointment.status === AppointmentStatus.SCHEDULED
      && appointment.doctorId === candidate.doctorId
      && appointment.startAt === candidate.startAt
    ));

    if (hasConflict) {
      throw new AppError('El medico ya tiene una cita agendada en ese horario.', 409);
    }
  }

  static assertUniqueScheduledSpecialty(appointments, candidate, ignoredAppointmentId = null) {
    const hasConflict = appointments.some((appointment) => (
      appointment.id !== ignoredAppointmentId
      && appointment.status === AppointmentStatus.SCHEDULED
      && appointment.patientDocument === candidate.patientDocument
      && appointment.specialty.toLowerCase() === candidate.specialty.toLowerCase()
    ));

    if (hasConflict) {
      throw new AppError('El paciente ya tiene una cita agendada para esa especialidad.', 409);
    }
  }

  static startOfLocalDay(date) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  }
}

module.exports = Appointment;
