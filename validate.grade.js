function validateGrade(grade) {
  if (typeof grade !== 'number' || Number.isNaN(grade)) {
    throw new Error(`Invalid grade "${grade}": must be a number.`);
  }
  if (grade < 0 || grade > 100) {
    throw new Error(`Invalid grade ${grade}: must be between 0 and 100.`);
  }
}

module.exports = validateGrade;
