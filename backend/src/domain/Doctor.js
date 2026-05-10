class Doctor {
  constructor({ id, name, specialty, room }) {
    this.id = id;
    this.name = name;
    this.specialty = specialty;
    this.room = room;
  }

  static from(data) {
    return new Doctor(data);
  }
}

module.exports = Doctor;
