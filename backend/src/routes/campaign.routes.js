const express = require('express');
const {
  createOrUpdateCampaign,
  getCampaign,
  updateStatus,
  saveActions,
  uploadMedia,
  saveSchedule,
  getDltTemplates // fetching templates for the dropdown
} = require('../controllers/campaign.controller');
const { protect } = require('../middleware/auth.middleware');
const upload = require('../middleware/upload.middleware');

const router = express.Router();

router.use(protect); // All campaign routes protected

router.post('/', createOrUpdateCampaign);
router.get('/templates', getDltTemplates);
router.get('/:id', getCampaign);
router.patch('/:id/status', updateStatus);
router.post('/:id/actions', saveActions);
router.post('/:id/media', upload.single('mediaFile'), uploadMedia);
router.post('/:id/schedule', saveSchedule);

module.exports = router;
