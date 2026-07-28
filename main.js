const addGrade = require('./modules/add.grade');
const deleteGrade = require('./modules/delete.grade');
const updateGrade = require('./modules/update.grade');
const { displayGrades } = require('./modules/read.grades');

const [, , command, ...args] = process.argv;

function printUsage() {
  console.log(`Usage:
  node main.js read
  node main.js add <name> <subject> <grade>
  node main.js update <idOrName> <field> <value>
  node main.js delete <idOrName>`);
}

try {
  switch (command) {
    case 'read': {
      displayGrades();
      break;
    }

    case 'add': {
      const [name, subject, grade] = args;
      if (!name || !subject || !grade) {
        printUsage();
        break;
      }
      const record = addGrade(name, subject, Number(grade));
      console.log('Added:', record);
      break;
    }

    case 'update': {
      const [idOrName, field, value] = args;
      if (!idOrName || !field || value === undefined) {
        printUsage();
        break;
      }
      const key = idOrName;
      const target = isNaN(Number(key)) ? key : Number(key);
      const updateValue = field === 'grade' ? Number(value) : value;
      const record = updateGrade(target, { [field]: updateValue });
      console.log(record ? `Updated: ${JSON.stringify(record)}` : 'Record not found.');
      break;
    }

    case 'delete': {
      const [idOrName] = args;
      if (!idOrName) {
        printUsage();
        break;
      }
      const target = isNaN(Number(idOrName)) ? idOrName : Number(idOrName);
      const deleted = deleteGrade(target);
      console.log(deleted ? 'Record deleted.' : 'Record not found.');
      break;
    }

    default: {
      printUsage();
    }
  }
} catch (err) {
  console.error(`Error: ${err.message}`);
  process.exitCode = 1;
}
