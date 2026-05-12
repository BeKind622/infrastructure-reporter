const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema(
  {
    issueType: {
      type: String,
      enum: ['pothole', 'road-sign', 'traffic-light', 'bus-stop', 'public-bin', 'vandalism', 'general'],
      required: true
    },
    description: {
      type: String,
      trim: true,
      maxlength: 1000
    },
    location: {
      lat: { type: Number, required: true },
      lng: { type: Number, required: true },
      address: { type: String, trim: true }
    },
    images: [{ type: String }],
    status: {
      type: String,
      enum: ['new', 'in-review', 'resolved'],
      default: 'new'
    },
    severity: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium'
    },
    aiMetadata: {
      summary: String,
      tags: [String]
    },
    reporter: {
      name: { type: String, trim: true },
      contact: { type: String, trim: true }
    }
  },
  { timestamps: true }
);

reportSchema.index({ 'location.lat': 1, 'location.lng': 1 });
reportSchema.index({ status: 1 });
reportSchema.index({ issueType: 1 });
reportSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Report', reportSchema);
