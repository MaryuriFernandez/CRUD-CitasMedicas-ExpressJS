const { readDatabase } = require('./memoryDatabase');
const Doctor = require('../domain/Doctor');

class DoctorRepository {
  async findAll() {
    const database = await readDatabase();
    return database.doctors.map((doctor) => Doctor.from(doctor));
  }

  async findById(id) {
    const doctors = await this.findAll();
    return doctors.find((doctor) => doctor.id === id) || null;
  }
}

module.exports = DoctorRepository;
