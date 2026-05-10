const Appointment = require('./Appointment');

function assertAppointmentSlot(startAt) {
  return Appointment.assertValidSlot(startAt);
}

function assertAppointmentDateIsFromTomorrow(startAt, now = new Date()) {
  Appointment.assertDateIsFromTomorrow(startAt, now);
}

function assertAppointmentIsNotWeekend(startAt) {
  Appointment.assertIsNotWeekend(startAt);
}

function assertAppointmentIsOutsideWorkingHours(startAt) {
  Appointment.assertIsOutsideWorkingHours(startAt);
}

function assertDoctorAvailability(appointments, candidate, ignoredAppointmentId = null) {
  Appointment.assertDoctorAvailability(appointments, candidate, ignoredAppointmentId);
}

function assertUniqueScheduledSpecialty(appointments, candidate, ignoredAppointmentId = null) {
  Appointment.assertUniqueScheduledSpecialty(appointments, candidate, ignoredAppointmentId);
}

module.exports = {
  assertAppointmentSlot,
  assertAppointmentDateIsFromTomorrow,
  assertAppointmentIsNotWeekend,
  assertAppointmentIsOutsideWorkingHours,
  assertDoctorAvailability,
  assertUniqueScheduledSpecialty,
};
