const {
  createAppointmentDto,
  updateAppointmentDto,
} = require('../dtos/appointment.dto');

class AppointmentController {
  constructor(appointmentService) {
    this.appointmentService = appointmentService;
  }

  list = async (_request, response, next) => {
    try {
      const appointments = await this.appointmentService.listAppointments();
      response.json(appointments);
    } catch (error) {
      next(error);
    }
  };

  getById = async (request, response, next) => {
    try {
      const appointment = await this.appointmentService.getAppointment(request.params.id);
      response.json(appointment);
    } catch (error) {
      next(error);
    }
  };

  create = async (request, response, next) => {
    try {
      const appointment = await this.appointmentService.createAppointment(createAppointmentDto(request.body));
      response.status(201).json(appointment);
    } catch (error) {
      next(error);
    }
  };

  update = async (request, response, next) => {
    try {
      const appointment = await this.appointmentService.updateAppointment(
        request.params.id,
        updateAppointmentDto(request.body),
      );
      response.json(appointment);
    } catch (error) {
      next(error);
    }
  };

  delete = async (request, response, next) => {
    try {
      await this.appointmentService.cancelAppointment(request.params.id);
      response.status(204).send();
    } catch (error) {
      next(error);
    }
  };
}

module.exports = AppointmentController;
