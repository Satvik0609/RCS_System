const pool = require('../../config/database');

exports.getCampaignsList = async (req, res) => {
  try {
    const { status, dateRange, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;
    
    let query = 'SELECT id, name, status, scheduled_at, recipient_count FROM campaigns WHERE user_id = ?';
    const params = [req.user.id];

    if (status && status !== 'All') {
      query += ' AND status = ?';
      params.push(status.toLowerCase());
    }

    if (dateRange && dateRange !== 'Last 30 Days') {
      // simplified logic for date ranges
      if (dateRange === 'Last 7 Days') {
        query += ' AND created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)';
      } else if (dateRange === 'This Month') {
        query += ' AND MONTH(created_at) = MONTH(NOW()) AND YEAR(created_at) = YEAR(NOW())';
      }
    } else {
       query += ' AND created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)';
    }

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));

    const [rows] = await pool.query(query, params);

    res.status(200).json({ success: true, data: rows });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

exports.getCampaignMetrics = async (req, res) => {
  try {
    const { campaignId } = req.params;

    // Verify ownership
    const [cRows] = await pool.query('SELECT id FROM campaigns WHERE id = ? AND user_id = ?', [campaignId, req.user.id]);
    if (cRows.length === 0) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const [rows] = await pool.query('SELECT * FROM campaign_metrics WHERE campaign_id = ?', [campaignId]);
    
    if (rows.length === 0) {
      return res.status(200).json({ success: true, data: null });
    }

    res.status(200).json({ success: true, data: rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

exports.getSummary = async (req, res) => {
  try {
    // Return aggregated KPIs across all campaigns for a user
    const [campaigns] = await pool.query('SELECT COUNT(id) as totalCampaigns FROM campaigns WHERE user_id = ?', [req.user.id]);
    
    const [metrics] = await pool.query(`
      SELECT 
        SUM(total_sent) as totalSent, 
        SUM(delivered) as totalDelivered,
        AVG(read_rate) as avgReadRate,
        AVG(ctr) as avgCtr
      FROM campaign_metrics m
      JOIN campaigns c ON m.campaign_id = c.id
      WHERE c.user_id = ?
    `, [req.user.id]);

    res.status(200).json({ 
      success: true, 
      data: {
        totalCampaigns: campaigns[0].totalCampaigns || 0,
        totalSent: metrics[0].totalSent || 0,
        totalDelivered: metrics[0].totalDelivered || 0,
        avgReadRate: metrics[0].avgReadRate ? parseFloat(metrics[0].avgReadRate).toFixed(1) : 0,
        avgCtr: metrics[0].avgCtr ? parseFloat(metrics[0].avgCtr).toFixed(1) : 0
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

exports.exportReport = async (req, res) => {
  try {
    const { status } = req.query;
    
    let query = `
      SELECT c.name, c.status, c.scheduled_at, m.total_sent, m.delivered, m.read_rate, m.ctr
      FROM campaigns c
      LEFT JOIN campaign_metrics m ON c.id = m.campaign_id
      WHERE c.user_id = ?
    `;
    const params = [req.user.id];

    if (status && status !== 'All') {
      query += ' AND c.status = ?';
      params.push(status.toLowerCase());
    }

    const [rows] = await pool.query(query, params);

    // Generate CSV string
    const header = "Campaign Name,Status,Scheduled At,Total Sent,Delivered,Read Rate (%),CTR (%)\\n";
    const csvContent = rows.map(r => 
      `"${r.name}",${r.status},${r.scheduled_at || ''},${r.total_sent || 0},${r.delivered || 0},${r.read_rate || 0},${r.ctr || 0}`
    ).join("\\n");

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="analytics_report.csv"');
    res.status(200).send(header + csvContent);
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};
