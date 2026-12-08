const Session = require('../models/Session');
const Scenario = require('../models/Scenario');
const Situation = require('../models/Situation');

// @desc    Start a new session for a scenario
// @route   POST /api/sessions/start
// body: { scenarioId }
const startSession = async (req, res) => {
  try {
    const { scenarioId } = req.body;

    if (!scenarioId) {
      return res.status(400).json({ message: 'scenarioId is required' });
    }

    const scenario = await Scenario.findById(scenarioId);
    if (!scenario) {
      return res.status(404).json({ message: 'Scenario not found' });
    }

    if (!scenario.startingSituation) {
      return res.status(400).json({ message: 'This scenario has no starting situation configured yet' });
    }

    const session = await Session.create({
      scenario: scenario._id,
      currentSituation: scenario.startingSituation,
      decisions: [],
      score: 0,
      budget: 100,
      risk: 0,
      resources: 100,
      status: 'in-progress',
    });

    const situation = await Situation.findById(scenario.startingSituation);

    res.status(201).json({ session, situation });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get current session state (with its current situation populated)
// @route   GET /api/sessions/:id
const getSession = async (req, res) => {
  try {
    const session = await Session.findById(req.params.id);
    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }

    let situation = null;
    if (session.currentSituation) {
      situation = await Situation.findById(session.currentSituation);
    }

    res.json({ session, situation });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Submit a decision for the current situation
// @route   POST /api/sessions/:id/decision
// body: { choiceIndex }  OR  { timedOut: true } for an auto-timeout
const submitDecision = async (req, res) => {
  try {
    const session = await Session.findById(req.params.id);
    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }

    if (session.status === 'completed') {
      return res.status(400).json({ message: 'This session has already been completed' });
    }

    const situation = await Situation.findById(session.currentSituation);
    if (!situation) {
      return res.status(404).json({ message: 'Current situation not found' });
    }

    const { choiceIndex, timedOut } = req.body;

    let chosenChoice;
    let choiceText;

    if (timedOut) {
      // No decision made in time: apply a small penalty, no chosen choice
      choiceText = 'No decision (time expired)';
      chosenChoice = {
        consequence: 'You hesitated too long and the situation resolved itself unfavorably.',
        score: -10,
        budgetChange: -5,
        riskChange: 10,
        resourceChange: -5,
        nextSituation: situation.choices[0] ? situation.choices[0].nextSituation : null,
      };
    } else {
      if (choiceIndex === undefined || !situation.choices[choiceIndex]) {
        return res.status(400).json({ message: 'A valid choiceIndex is required' });
      }
      chosenChoice = situation.choices[choiceIndex];
      choiceText = chosenChoice.text;
    }

    // Update session state
    session.decisions.push({
      situationTitle: situation.title,
      choiceText,
      consequence: chosenChoice.consequence,
      scoreChange: chosenChoice.score || 0,
    });

    session.score += chosenChoice.score || 0;
    session.budget = Math.max(0, Math.min(100, session.budget + (chosenChoice.budgetChange || 0)));
    session.risk = Math.max(0, Math.min(100, session.risk + (chosenChoice.riskChange || 0)));
    session.resources = Math.max(0, Math.min(100, session.resources + (chosenChoice.resourceChange || 0)));

    let nextSituation = null;

    if (chosenChoice.nextSituation) {
      nextSituation = await Situation.findById(chosenChoice.nextSituation);
    }

    if (!nextSituation || nextSituation.isFinal) {
      // End of the journey
      session.status = 'completed';
      session.completedAt = new Date();
      session.currentSituation = nextSituation ? nextSituation._id : null;
      session.finalOutcome = nextSituation
        ? nextSituation.finalOutcomeText || nextSituation.description
        : 'Your journey has ended.';
    } else {
      session.currentSituation = nextSituation._id;
    }

    await session.save();

    res.json({
      session,
      situation: session.status === 'completed' ? null : nextSituation,
      consequence: chosenChoice.consequence,
      scoreChange: chosenChoice.score || 0,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get the full decision journey for a session
// @route   GET /api/sessions/:id/journey
const getJourney = async (req, res) => {
  try {
    const session = await Session.findById(req.params.id).populate('scenario', 'title');
    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }

    res.json({
      scenarioTitle: session.scenario.title,
      decisions: session.decisions,
      score: session.score,
      budget: session.budget,
      risk: session.risk,
      resources: session.resources,
      status: session.status,
      finalOutcome: session.finalOutcome,
      startedAt: session.startedAt,
      completedAt: session.completedAt,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  startSession,
  getSession,
  submitDecision,
  getJourney,
};
