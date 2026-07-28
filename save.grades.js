const fs = require('fs');
const path = require('path');

const DATA_PATH = path.join(__dirname, '..', 'data', 'grades.json');

function saveGrades(grades) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(grades, null, 2), 'utf-8');
}

module.exports = saveGrades;
module.exports.DATA_PATH = DATA_PATH;
