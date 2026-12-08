const mongoose = require('mongoose');

const choiceSchema = new mongoose.Schema({
  text: { type: String, required: true },
  consequence: { type: String, required: true },
  nextSituation: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Situation',
    default: null,
  },
  score: { type: Number, default: 0 },
  budgetChange: { type: Number, default: 0 },
  riskChange: { type: Number, default: 0 },
  resourceChange: { type: Number, default: 0 },
});

const situationSchema = new mongoose.Schema(
  {
    scenarioId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Scenario',
      required: true,
    },
    title: { type: String, required: true },
    description: { type: String, required: true },
    choices: [choiceSchema],
    isFinal: { type: Boolean, default: false },
    finalOutcomeText: { type: String, default: null },
    timeLimitSeconds: { type: Number, default: 30 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Situation', situationSchema);
