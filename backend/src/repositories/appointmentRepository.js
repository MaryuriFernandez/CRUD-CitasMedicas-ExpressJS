const { readDatabase, writeDatabase } = require('./memoryDatabase');
const Appointment = require('../domain/Appointment');

class AppointmentRepository {
  async findAll() {
    const database = await readDatabase();
    return database.appointments.map((appointment) => Appointment.from(appointment));
  }

  async findById(id) {
    const appointments = await this.findAll();
    return appointments.find((appointment) => appointment.id === id) || null;
  }

  async create(appointment) {
    const database = await readDatabase();
    database.appointments.push(appointment);
    await writeDatabase(database);
    return appointment;
  }

  async update(id, appointmentData) {
    const database = await readDatabase();
    const index = database.appointments.findIndex((appointment) => appointment.id === id);

    if (index === -1) {
      return null;
    }

    database.appointments[index] = {
      ...database.appointments[index],
      ...appointmentData,
      updatedAt: new Date().toISOString(),
    };

    await writeDatabase(database);
    return database.appointments[index];
  }

  async delete(id) {
    const database = await readDatabase();
    const index = database.appointments.findIndex((appointment) => appointment.id === id);

    if (index === -1) {
      return null;
    }

    const [deleted] = database.appointments.splice(index, 1);
    await writeDatabase(database);
    return deleted;
  }
}

module.exports = AppointmentRepository;
