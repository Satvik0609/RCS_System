const pool = require('../../config/database');
const { parseCsv } = require('../utils/csvParser');
const fs = require('fs');

exports.uploadRecipients = async (req, res) => {
  try {
    const { campaignId } = req.body;
    
    if (!req.file || !campaignId) {
      return res.status(400).json({ success: false, message: 'File and campaignId required' });
    }

    // Verify campaign belongs to user
    const [cRows] = await pool.query('SELECT id FROM campaigns WHERE id = ? AND user_id = ?', [campaignId, req.user.id]);
    if (cRows.length === 0) {
      return res.status(403).json({ success: false, message: 'Not authorized for this campaign' });
    }

    const data = await parseCsv(req.file.path);
    
    // Process records. Assume CSV has a 'phone' column.
    const validRecipients = [];
    let invalidCount = 0;

    data.forEach(row => {
      // Find the key for phone number ignoring case/whitespace
      const phoneKey = Object.keys(row).find(k => k.trim().toLowerCase() === 'phone' || k.trim().toLowerCase() === 'phone_number' || k.trim().toLowerCase() === 'mobile');
      
      let phone = phoneKey ? row[phoneKey].trim() : Object.values(row)[0].trim(); // Fallback to first col

      // basic validation
      if (phone && phone.length >= 10) {
        // ensure +91 or + prefix
        if (!phone.startsWith('+')) phone = '+' + phone;
        validRecipients.push([campaignId, phone, 'Other', 'Unknown', 'pending']);
      } else {
        invalidCount++;
      }
    });

    if (validRecipients.length > 0) {
      // Clear old recipients for this campaign
      await pool.query('DELETE FROM campaign_recipients WHERE campaign_id = ?', [campaignId]);

      // Bulk insert
      await pool.query('INSERT INTO campaign_recipients (campaign_id, phone_number, device_type, region, status) VALUES ?', [validRecipients]);
      
      // Update campaign count
      await pool.query('UPDATE campaigns SET recipient_count = ? WHERE id = ?', [validRecipients.length, campaignId]);
    }

    // Clean up file
    fs.unlinkSync(req.file.path);

    res.status(200).json({
      success: true,
      totalCount: validRecipients.length + invalidCount,
      validCount: validRecipients.length,
      invalidCount: invalidCount
    });

  } catch (error) {
    console.error(error);
    if (req.file) fs.unlinkSync(req.file.path);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

exports.getCampaignRecipients = async (req, res) => {
  try {
    const { campaignId } = req.params;
    
    // Verify campaign belongs to user
    const [cRows] = await pool.query('SELECT id FROM campaigns WHERE id = ? AND user_id = ?', [campaignId, req.user.id]);
    if (cRows.length === 0) {
      return res.status(403).json({ success: false, message: 'Not authorized for this campaign' });
    }

    const [rows] = await pool.query('SELECT phone_number, device_type, region, status FROM campaign_recipients WHERE campaign_id = ? LIMIT 100', [campaignId]); // Return max 100 for preview
    
    res.status(200).json({ success: true, data: rows });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};
