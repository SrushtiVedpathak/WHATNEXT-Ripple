const Scenario = require('../models/Scenario');
const Situation = require('../models/Situation');
const Session = require('../models/Session');

// @desc    Get all scenarios
// @route   GET /api/scenarios
const getScenarios = async (req, res) => {
  try {
    const scenarios = await Scenario.find().sort({ createdAt: -1 });
    res.json(scenarios);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get a single scenario by ID
// @route   GET /api/scenarios/:id
const getScenarioById = async (req, res) => {
  try {
    const scenario = await Scenario.findById(req.params.id);
    if (!scenario) {
      return res.status(404).json({ message: 'Scenario not found' });
    }
    res.json(scenario);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all situations belonging to a scenario
// @route   GET /api/scenarios/:id/situations
const getScenarioSituations = async (req, res) => {
  try {
    const situations = await Situation.find({ scenarioId: req.params.id }).sort({ createdAt: 1 });
    res.json(situations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new scenario
// @route   POST /api/scenarios
const createScenario = async (req, res) => {
  try {
    const { title, description, category, difficulty } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: 'Title and description are required' });
    }

    const scenario = await Scenario.create({ title, description, category, difficulty });
    res.status(201).json(scenario);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a scenario
// @route   PUT /api/scenarios/:id
const updateScenario = async (req, res) => {
  try {
    const scenario = await Scenario.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!scenario) {
      return res.status(404).json({ message: 'Scenario not found' });
    }

    res.json(scenario);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a scenario (and its situations + sessions)
// @route   DELETE /api/scenarios/:id
const deleteScenario = async (req, res) => {
  try {
    const scenario = await Scenario.findByIdAndDelete(req.params.id);

    if (!scenario) {
      return res.status(404).json({ message: 'Scenario not found' });
    }

    await Situation.deleteMany({ scenarioId: scenario._id });
    await Session.deleteMany({ scenario: scenario._id });

    res.json({ message: 'Scenario and related data deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getScenarios,
  getScenarioById,
  getScenarioSituations,
  createScenario,
  updateScenario,
  deleteScenario,
};
