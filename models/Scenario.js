const mongoose = require('mongoose');

const scenarioSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, default: 'General' },
    difficulty: {
      type: String,
      enum: ['Easy', 'Medium', 'Hard'],
      default: 'Medium',
    },
    startingSituation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Situation',
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Scenario', scenarioSchema);
