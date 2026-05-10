const express = require('express');
const environment = require('./config/environment');
const corsMiddleware = require('./middlewares/corsMiddleware');
const errorMiddleware = require('./middlewares/errorMiddleware');
const AppointmentRepository = require('./repositories/appointmentRepository');
const DoctorRepository = require('./repositories/doctorRepository');
const AppointmentService = require('./services/appointmentService');
const DoctorService = require('./services/doctorService');
const AppointmentController = require('./controllers/appointmentController');
const DoctorController = require('./controllers/doctorController');
const appointmentRoutes = require('./routes/appointmentRoutes');
const doctorRoutes = require('./routes/doctorRoutes');

function createApp() {
  const app = express();

  const doctorRepository = new DoctorRepository();
  const appointmentRepository = new AppointmentRepository();
  const doctorService = new DoctorService(doctorRepository);
  const appointmentService = new AppointmentService(appointmentRepository, doctorRepository);
  const doctorController = new DoctorController(doctorService);
  const appointmentController = new AppointmentController(appointmentService);

  app.use(corsMiddleware);
  app.use(express.json());

  app.get('/health', (_request, response) => {
    response.json({ status: 'ok', service: 'citas-medicas-api' });
  });

  app.use(`${environment.apiPrefix}/doctors`, doctorRoutes(doctorController));
  app.use(`${environment.apiPrefix}/appointments`, appointmentRoutes(appointmentController));
  app.use(errorMiddleware);

  return app;
}

module.exports = createApp;
