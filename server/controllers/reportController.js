const path = require('path');
const fs = require('fs');
const Report = require('../models/Report');
const { generateSummary } = require('../services/aiService');

exports.getReports = async (req, res) => {
  try {
    const { status, issueType, search, limit = 50, page = 1 } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (issueType) filter.issueType = issueType;
    if (search) {
      const re = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [
        { description: re },
        { 'location.address': re },
        { 'aiMetadata.summary': re }
      ];
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [reports, total] = await Promise.all([
      Report.find(filter).sort({ createdAt: -1 }).skip(skip).limit(parseInt(limit)).lean(),
      Report.countDocuments(filter)
    ]);

    res.json({ reports, total, page: parseInt(page), limit: parseInt(limit) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getReport = async (req, res) => {
  try {
    const report = await Report.findById(req.params.id).lean();
    if (!report) return res.status(404).json({ error: 'Report not found' });
    res.json(report);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createReport = async (req, res) => {
  try {
    const { issueType, description, lat, lng, address, severity, reporterName, reporterContact } = req.body;

    if (!issueType || lat == null || lng == null) {
      return res.status(400).json({ error: 'issueType, lat, and lng are required' });
    }

    const images = (req.files || []).map(f => `/uploads/${f.filename}`);

    const reportData = {
      issueType,
      description: description || '',
      location: { lat: parseFloat(lat), lng: parseFloat(lng), address: address || '' },
      images,
      severity: severity || 'medium',
      reporter: { name: reporterName || '', contact: reporterContact || '' }
    };

    // Generate AI summary asynchronously — don't fail the request if AI is unavailable
    try {
      const ai = await generateSummary(reportData);
      reportData.aiMetadata = ai;
    } catch (aiErr) {
      console.warn('AI summary skipped:', aiErr.message);
    }

    const report = await Report.create(reportData);
    res.status(201).json(report);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!['new', 'in-review', 'resolved'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status value' });
    }
    const report = await Report.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, lean: true }
    );
    if (!report) return res.status(404).json({ error: 'Report not found' });
    res.json(report);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteReport = async (req, res) => {
  try {
    const report = await Report.findByIdAndDelete(req.params.id).lean();
    if (!report) return res.status(404).json({ error: 'Report not found' });

    for (const imgPath of report.images || []) {
      const full = path.join(__dirname, '..', imgPath);
      if (fs.existsSync(full)) fs.unlinkSync(full);
    }

    res.json({ message: 'Report deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
