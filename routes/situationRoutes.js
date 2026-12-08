const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  getSituationById,
  createSituation,
  updateSituation,
  deleteSituation,
} = require('../controllers/situationController');

// Public (used by the user-facing simulation)
router.get('/:id', getSituationById);

// Admin-only
router.post('/', protect, createSituation);
router.put('/:id', protect, updateSituation);
router.delete('/:id', protect, deleteSituation);

module.exports = router;
