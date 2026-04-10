const express = require('express');
const { getCampaignsList, getCampaignMetrics, getSummary, exportReport } = require('../controllers/analytics.controller');
const { protect } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(protect);

router.get('/campaigns', getCampaignsList);
router.get('/metrics/:campaignId', getCampaignMetrics);
router.get('/summary', getSummary);
router.get('/export', exportReport);

module.exports = router;
