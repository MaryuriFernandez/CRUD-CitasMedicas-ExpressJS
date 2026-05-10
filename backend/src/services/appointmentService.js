const AppError = require('../utils/AppError');
const { generateId } = require('../utils/idGenerator');
const Appointment = require('../domain/Appointment');

class AppointmentService {
  constructor(appointmentRepository, doctorRepository) {
    this.appointmentRepository = appointmentRepository;
    this.doctorRepository = doctorRepository;
  }

  async listAppointments() {
    const [appointments, doctors] = await Promise.all([
      this.appointmentRepository.findAll(),
      this.doctorRepository.findAll(),
    ]);

    return appointments
      .map((appointment) => this.withDoctor(appointment, doctors))
      .sort((a, b) => new Date(a.startAt) - new Date(b.startAt));
  }

  async getAppointment(id) {
    const [appointment, doctors] = await Promise.all([
      this.appointmentRepository.findById(id),
      this.doctorRepository.findAll(),
    ]);

    if (!appointment) {
      throw new AppError('La cita medica no existe.', 404);
    }

    return this.withDoctor(appointment, doctors);
  }

  async createAppointment(dto) {
    const doctor = await this.doctorRepository.findById(dto.doctorId);

    if (!doctor) {
      throw new AppError('El medico seleccionado no existe.', 404);
    }

    const appointments = await this.appointmentRepository.findAll();
    const candidate = Appointment.create({
      id: generateId(),
      patientName: dto.patientName,
      patientDocument: dto.patientDocument,
      doctor,
      startAt: dto.startAt,
      appointments,
    });

    const created = await this.appointmentRepository.create(candidate);
    return this.withDoctor(created, [doctor]);
  }

  async updateAppointment(id, dto) {
    const current = await this.appointmentRepository.findById(id);

    if (!current) {
      throw new AppError('La cita medica no existe.', 404);
    }

    const doctorId = dto.doctorId ?? current.doctorId;
    const doctor = await this.doctorRepository.findById(doctorId);

    if (!doctor) {
      throw new AppError('El medico seleccionado no existe.', 404);
    }

    const appointments = await this.appointmentRepository.findAll();
    const candidate = current.update({
      ...this.removeUndefined(dto),
      doctor,
      appointments,
    });

    const updated = await this.appointmentRepository.update(id, candidate);
    return this.withDoctor(updated, [doctor]);
  }

  async cancelAppointment(id) {
    const deleted = await this.appointmentRepository.delete(id);

    if (!deleted) {
      throw new AppError('La cita medica no existe.', 404);
    }

    return deleted;
  }

  withDoctor(appointment, doctors) {
    const doctor = doctors.find((item) => item.id === appointment.doctorId);
    return {
      ...appointment,
      doctor,
    };
  }

  removeUndefined(payload) {
    return Object.fromEntries(
      Object.entries(payload).filter(([, value]) => value !== undefined),
    );
  }
}

module.exports = AppointmentService;
