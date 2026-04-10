const express = require('express');
const { uploadRecipients, getCampaignRecipients } = require('../controllers/recipient.controller');
const { protect } = require('../middleware/auth.middleware');
const upload = require('../middleware/upload.middleware');

const router = express.Router();

router.use(protect);

router.post('/upload', upload.single('csvFile'), uploadRecipients);
router.get('/campaign/:campaignId', getCampaignRecipients);

module.exports = router;
