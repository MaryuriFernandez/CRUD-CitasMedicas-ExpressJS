class DoctorService {
  constructor(doctorRepository) {
    this.doctorRepository = doctorRepository;
  }

  listDoctors() {
    return this.doctorRepository.findAll();
  }
}

module.exports = DoctorService;
