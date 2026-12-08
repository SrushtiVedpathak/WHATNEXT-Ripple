const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  getScenarios,
  getScenarioById,
  getScenarioSituations,
  createScenario,
  updateScenario,
  deleteScenario,
} = require('../controllers/scenarioController');

// Public (used by the user-facing simulation)
router.get('/', getScenarios);
router.get('/:id', getScenarioById);
router.get('/:id/situations', getScenarioSituations);

// Admin-only (create/edit/delete scenarios)
router.post('/', protect, createScenario);
router.put('/:id', protect, updateScenario);
router.delete('/:id', protect, deleteScenario);

module.exports = router;
