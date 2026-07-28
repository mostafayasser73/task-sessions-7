const readGrades = require('./read.grades');
const saveGrades = require('./save.grades');
const validateGrade = require('./validate.grade');

function updateGrade(idOrName, updates) {
  if ('grade' in updates) {
    validateGrade(updates.grade);
  }

  const grades = readGrades();
  const record = grades.find(
    (g) => g.id === idOrName || g.name === idOrName
  );

  if (!record) {
    return null;
  }

  Object.assign(record, updates);
  saveGrades(grades);

  return record;
}

module.exports = updateGrade;
