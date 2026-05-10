class DoctorController {
  constructor(doctorService) {
    this.doctorService = doctorService;
  }

  list = async (_request, response, next) => {
    try {
      const doctors = await this.doctorService.listDoctors();
      response.json(doctors);
    } catch (error) {
      next(error);
    }
  };
}

module.exports = DoctorController;
