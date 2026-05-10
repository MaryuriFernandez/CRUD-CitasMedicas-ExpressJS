const initialDatabase = {
  doctors: [
    { id: 'doc-1', name: 'Dra. Laura Medina', specialty: 'Medicina General', room: 'Consultorio 101' },
    { id: 'doc-2', name: 'Dr. Carlos Rojas', specialty: 'Terapia Neural', room: 'Consultorio 204' },
    { id: 'doc-3', name: 'Dra. Sofia Herrera', specialty: 'Pediatria', room: 'Consultorio 305' },
    { id: 'doc-4', name: 'Dr. Andres Torres', specialty: 'Fisioterapia', room: 'Consultorio 112' },
  ],
  appointments: [],
};

const database = structuredClone(initialDatabase);

function clone(value) {
  return structuredClone(value);
}

async function readDatabase() {
  return clone(database);
}

async function writeDatabase(nextDatabase) {
  database.doctors = clone(nextDatabase.doctors);
  database.appointments = clone(nextDatabase.appointments);
}

module.exports = {
  readDatabase,
  writeDatabase,
};
