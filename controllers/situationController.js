const Situation = require('../models/Situation');
const Scenario = require('../models/Scenario');

// @desc    Get a single situation by ID
// @route   GET /api/situations/:id
const getSituationById = async (req, res) => {
  try {
    const situation = await Situation.findById(req.params.id);
    if (!situation) {
      return res.status(404).json({ message: 'Situation not found' });
    }
    res.json(situation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new situation
// @route   POST /api/situations
const createSituation = async (req, res) => {
  try {
    const { scenarioId, title, description, choices, isFinal, finalOutcomeText, timeLimitSeconds } = req.body;

    if (!scenarioId || !title || !description) {
      return res.status(400).json({ message: 'scenarioId, title and description are required' });
    }

    const scenario = await Scenario.findById(scenarioId);
    if (!scenario) {
      return res.status(404).json({ message: 'Parent scenario not found' });
    }

    const situation = await Situation.create({
      scenarioId,
      title,
      description,
      choices: choices || [],
      isFinal: !!isFinal,
      finalOutcomeText: finalOutcomeText || null,
      timeLimitSeconds: timeLimitSeconds || 30,
    });

    // If this scenario has no starting situation yet, set this as the starting one
    if (!scenario.startingSituation) {
      scenario.startingSituation = situation._id;
      await scenario.save();
    }

    res.status(201).json(situation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a situation (including its choices array)
// @route   PUT /api/situations/:id
const updateSituation = async (req, res) => {
  try {
    const situation = await Situation.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!situation) {
      return res.status(404).json({ message: 'Situation not found' });
    }

    res.json(situation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a situation
// @route   DELETE /api/situations/:id
const deleteSituation = async (req, res) => {
  try {
    const situation = await Situation.findByIdAndDelete(req.params.id);

    if (!situation) {
      return res.status(404).json({ message: 'Situation not found' });
    }

    // If it was the scenario's starting situation, clear that reference
    await Scenario.updateOne(
      { startingSituation: situation._id },
      { $set: { startingSituation: null } }
    );

    res.json({ message: 'Situation deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getSituationById,
  createSituation,
  updateSituation,
  deleteSituation,
};
