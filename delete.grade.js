const readGrades = require('./read.grades');
const saveGrades = require('./save.grades');

function deleteGrade(idOrName) {
  const grades = readGrades();
  const index = grades.findIndex(
    (g) => g.id === idOrName || g.name === idOrName
  );

  if (index === -1) {
    return false;
  }

  grades.splice(index, 1);
  saveGrades(grades);

  return true;
}

module.exports = deleteGrade;
