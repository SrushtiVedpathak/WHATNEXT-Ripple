const mongoose = require('mongoose');

const decisionSchema = new mongoose.Schema({
  situationTitle: String,
  choiceText: String,
  consequence: String,
  scoreChange: Number,
});

const sessionSchema = new mongoose.Schema(
  {
    scenario: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Scenario',
      required: true,
    },
    currentSituation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Situation',
      default: null,
    },
    decisions: [decisionSchema],
    score: { type: Number, default: 0 },
    budget: { type: Number, default: 100 },
    risk: { type: Number, default: 0 },
    resources: { type: Number, default: 100 },
    status: {
      type: String,
      enum: ['in-progress', 'completed'],
      default: 'in-progress',
    },
    finalOutcome: { type: String, default: null },
    completedAt: { type: Date, default: null },
  },
  { timestamps: { createdAt: 'startedAt', updatedAt: true } }
);

module.exports = mongoose.model('Session', sessionSchema);
