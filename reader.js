// reader.js
// baca participants.json secara async dan export fungsi getParticipants()

const fs = require('fs').promises;
const path = require('path');

async function getParticipants() {
  const filePath = path.join(__dirname, 'participants.json');
  const raw = await fs.readFile(filePath, 'utf-8'); // async read
  // parsing, pastikan valid JSON
  return JSON.parse(raw);
}

module.exports = { getParticipants };
