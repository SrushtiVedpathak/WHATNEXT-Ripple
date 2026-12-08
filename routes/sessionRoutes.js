const express = require('express');
const router = express.Router();
const {
  startSession,
  getSession,
  submitDecision,
  getJourney,
} = require('../controllers/sessionController');

router.post('/start', startSession);
router.get('/:id', getSession);
router.post('/:id/decision', submitDecision);
router.get('/:id/journey', getJourney);

module.exports = router;
