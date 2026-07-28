const fs = require('fs');
const { DATA_PATH } = require('./save.grades');

function readGrades() {
  if (!fs.existsSync(DATA_PATH)) {
    return [];
  }
  const raw = fs.readFileSync(DATA_PATH, 'utf-8').trim();
  return raw ? JSON.parse(raw) : [];
}

function displayGrades() {
  const grades = readGrades();
  if (grades.length === 0) {
    console.log('No grade records found.');
    return;
  }
  console.table(grades);
}

module.exports = readGrades;
module.exports.displayGrades = displayGrades;
