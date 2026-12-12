const XLSX = require('xlsx');
const path = require('path');
const fs = require('fs');
const { getOrCreateCategory, getOrCreateSupplier, medicineExists } = require('./services/excelImportService');

(async () => {
  const filePath = path.join(__dirname, '..', 'client', 'public', 'templates', 'medicines_template.xlsx');
  if (!fs.existsSync(filePath)) {
    console.log('template missing', filePath);
    process.exit(0);
  }

  const workbook = XLSX.readFile(filePath);
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  const data = XLSX.utils.sheet_to_json(sheet);
  console.log('rows', data.length);
  console.log('first row keys', Object.keys(data[0] || {}));

  for (const row of data.slice(0, 3)) {
    try {
      const categoryResult = await getOrCreateCategory(row['Category']);
      const supplierResult = await getOrCreateSupplier(row['Supplier']);
      const medicine = await medicineExists(row['Barcode'], row['Medicine Name']);
      console.log(JSON.stringify({ row, categoryResult, supplierResult, medicine }, null, 2));
    } catch (err) {
      console.error('sample error', err.message);
    }
  }
})();
