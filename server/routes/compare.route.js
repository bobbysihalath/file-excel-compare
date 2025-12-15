const express = require('express');
const multer = require('multer');
const controller = require('../controllers/compare.controller');

const upload = multer({ dest: 'uploads/' });
const router = express.Router();

router.post(
    '/',
    upload.fields([
        { name: 'fileA', maxCount: 1 },
        { name: 'fileB', maxCount: 1 }
    ]),
    controller.compareExcel
);


module.exports = router;
