const fs = require('fs/promises');
const path = require('path');

const databasePath = path.join(__dirname, '../../data/database.json');

const seed = {
  doctors: [
    { id: 'doc-1', name: 'Dra. Laura Medina', specialty: 'Medicina general', room: 'Consultorio 101' },
    { id: 'doc-2', name: 'Dr. Carlos Rojas', specialty: 'Cardiologia', room: 'Consultorio 204' },
    { id: 'doc-3', name: 'Dra. Sofia Herrera', specialty: 'Pediatria', room: 'Consultorio 305' },
    { id: 'doc-4', name: 'Dr. Andres Torres', specialty: 'Dermatologia', room: 'Consultorio 112' },
  ],
  appointments: [],
};

async function ensureDatabase() {
  try {
    await fs.access(databasePath);
  } catch {
    await fs.mkdir(path.dirname(databasePath), { recursive: true });
    await fs.writeFile(databasePath, JSON.stringify(seed, null, 2));
  }
}

async function readDatabase() {
  await ensureDatabase();
  const content = await fs.readFile(databasePath, 'utf8');
  return JSON.parse(content);
}

async function writeDatabase(database) {
  await fs.writeFile(databasePath, JSON.stringify(database, null, 2));
}

module.exports = {
  readDatabase,
  writeDatabase,
};
