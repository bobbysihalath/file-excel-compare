const excelService = require('../services/excel.service');
const compareService = require('../services/compare.service');

exports.compareExcel = async (req, res) => {
    try {
        console.log(req.files); // 👈 debug ชั่วคราว

        if (!req.files?.fileA || !req.files?.fileB) {
            return res.status(400).json({ message: 'Files are required' });
        }

        const fileA = req.files.fileA[0].path;
        const fileB = req.files.fileB[0].path;

        const sheetA = req.body.sheetA;
        const sheetB = req.body.sheetB;
        const keyColumn = req.body.keyColumn;

        const compareMode = {
            ignoreCase: req.body.ignoreCase === 'true' || req.body.ignoreCase === true,
            ignoreSpace: req.body.ignoreSpace === 'true' || req.body.ignoreSpace === true
        };

        const dataA = excelService.readExcel(fileA, sheetA);
        const dataB = excelService.readExcel(fileB, sheetB);

        const result = compareService.compare(
            dataA,
            dataB,
            keyColumn,
            compareMode
        );

        res.json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: err.message });
    }
};

