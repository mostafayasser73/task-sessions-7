const readGrades = require('./read.grades');
const saveGrades = require('./save.grades');
const validateGrade = require('./validate.grade');

function addGrade(name, subject, grade) {
  validateGrade(grade);

  const grades = readGrades();
  const nextId = grades.reduce((max, g) => Math.max(max, g.id), 0) + 1;

  const record = { id: nextId, name, subject, grade };
  grades.push(record);
  saveGrades(grades);

  return record;
}

module.exports = addGrade;
