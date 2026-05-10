const AppError = require('../utils/AppError');

function requireString(payload, field) {
  const value = payload[field];

  if (typeof value !== 'string' || value.trim() === '') {
    throw new AppError(`El campo ${field} es obligatorio.`, 400);
  }

  return value.trim();
}

function createAppointmentDto(payload) {
  return {
    patientName: requireString(payload, 'patientName'),
    patientDocument: requireString(payload, 'patientDocument'),
    doctorId: requireString(payload, 'doctorId'),
    startAt: requireString(payload, 'startAt'),
  };
}

function updateAppointmentDto(payload) {
  return {
    patientName: payload.patientName === undefined ? undefined : requireString(payload, 'patientName'),
    patientDocument: payload.patientDocument === undefined ? undefined : requireString(payload, 'patientDocument'),
    doctorId: payload.doctorId === undefined ? undefined : requireString(payload, 'doctorId'),
    startAt: payload.startAt === undefined ? undefined : requireString(payload, 'startAt'),
  };
}

module.exports = {
  createAppointmentDto,
  updateAppointmentDto,
};
