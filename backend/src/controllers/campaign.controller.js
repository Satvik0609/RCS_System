const pool = require('../../config/database');

exports.createOrUpdateCampaign = async (req, res) => {
  try {
    const {
      id, name, type, rich_cards, suggested_actions, location_share,
      dlt_template_id, sender_header, audience_name, message_title, message_body
    } = req.body;

    const user_id = req.user.id;

    if (id) {
      // Update existing campaign
      const updateQuery = `
        UPDATE campaigns 
        SET name=?, type=?, rich_cards=?, suggested_actions=?, location_share=?,
            dlt_template_id=?, sender_header=?, audience_name=?, message_title=?, message_body=?
        WHERE id=? AND user_id=?
      `;
      await pool.query(updateQuery, [
        name, type, rich_cards ? 1 : 0, suggested_actions ? 1 : 0, location_share ? 1 : 0,
        dlt_template_id || null, sender_header, audience_name, message_title, message_body,
        id, user_id
      ]);
      return res.status(200).json({ success: true, campaignId: id });
    } else {
      // Create new campaign
      const insertQuery = `
        INSERT INTO campaigns (user_id, name, type, rich_cards, suggested_actions, location_share, dlt_template_id, sender_header, audience_name, message_title, message_body, status)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'draft')
      `;
      const [result] = await pool.query(insertQuery, [
        user_id, name, type, rich_cards ? 1 : 0, suggested_actions ? 1 : 0, location_share ? 1 : 0,
        dlt_template_id || null, sender_header, audience_name, message_title, message_body
      ]);
      return res.status(201).json({ success: true, campaignId: result.insertId });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

exports.getCampaign = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM campaigns WHERE id = ? AND user_id = ?', [req.params.id, req.user.id]);
    const campaign = rows[0];

    if (!campaign) {
      return res.status(404).json({ success: false, message: 'Campaign not found' });
    }

    const [actions] = await pool.query('SELECT * FROM campaign_actions WHERE campaign_id = ?', [req.params.id]);
    campaign.actionsList = actions;

    const [metrics] = await pool.query('SELECT * FROM campaign_metrics WHERE campaign_id = ?', [req.params.id]);
    campaign.metrics = metrics[0] || null;

    res.status(200).json({ success: true, data: campaign });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    await pool.query('UPDATE campaigns SET status = ? WHERE id = ? AND user_id = ?', [status, req.params.id, req.user.id]);
    
    // Create audit log
    await pool.query('INSERT INTO audit_logs (campaign_id, user_id, event_type, message) VALUES (?, ?, ?, ?)', [
      req.params.id, req.user.id, 'status_updated', `Campaign status changed to ${status}`
    ]);

    if (status === 'scheduled' || status === 'sending') {
      // Setup default metrics if launched
      await pool.query('INSERT IGNORE INTO campaign_metrics (campaign_id) VALUES (?)', [req.params.id]);
    }

    res.status(200).json({ success: true, message: 'Status updated' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

exports.saveActions = async (req, res) => {
  try {
    const { actions } = req.body; // array of { label, action_type, payload }
    
    // Clear existing
    await pool.query('DELETE FROM campaign_actions WHERE campaign_id = ?', [req.params.id]);

    if (actions && actions.length > 0) {
      const values = actions.map(a => [req.params.id, a.label, a.action_type, a.payload]);
      await pool.query('INSERT INTO campaign_actions (campaign_id, label, action_type, payload) VALUES ?', [values]);
    }

    res.status(200).json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

exports.uploadMedia = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    const mediaUrl = `/uploads/${req.file.filename}`;
    
    await pool.query('UPDATE campaigns SET media_url = ?, media_type = ? WHERE id = ? AND user_id = ?', [
      mediaUrl, req.file.mimetype, req.params.id, req.user.id
    ]);

    res.status(200).json({ success: true, mediaUrl });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

exports.saveSchedule = async (req, res) => {
  try {
    const { scheduled_at, send_immediately, expiration_hours, throughput_limit } = req.body;

    await pool.query(`
      UPDATE campaigns 
      SET scheduled_at=?, send_immediately=?, expiration_hours=?, throughput_limit=?
      WHERE id=? AND user_id=?
    `, [
      scheduled_at || null, send_immediately ? 1 : 0, expiration_hours || 24, throughput_limit || 500,
      req.params.id, req.user.id
    ]);

    res.status(200).json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

exports.getDltTemplates = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM dlt_templates WHERE status = 'approved'");
    res.status(200).json({ success: true, data: rows });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};
