const XLSX = require('xlsx');

exports.readExcel = (filePath, sheetName) => {
    const wb = XLSX.readFile(filePath, { cellDates: true });
    const ws = wb.Sheets[sheetName];
    return XLSX.utils.sheet_to_json(ws, { defval: '' });
};
