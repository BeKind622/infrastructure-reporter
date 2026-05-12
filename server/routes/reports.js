const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const ctrl = require('../controllers/reportController');

router.get('/', ctrl.getReports);
router.get('/:id', ctrl.getReport);
router.post('/', upload.array('images', 5), ctrl.createReport);
router.patch('/:id/status', ctrl.updateStatus);
router.delete('/:id', ctrl.deleteReport);

module.exports = router;
