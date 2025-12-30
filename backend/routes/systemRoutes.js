const express = require('express');
const router = express.Router();
const {
    getAllSystems,
    getDepartmentSystems,
    addSystem,
    updateSystem,
    deleteSystem,
    getSystemStats
} = require('../controllers/systemController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Public or Protected routes
router.get('/', protect, authorize('admin', 'dean'), getAllSystems);
router.get('/my-dept', protect, authorize('hod'), getDepartmentSystems);
router.get('/stats', protect, authorize('dean'), getSystemStats);

router.post('/', protect, authorize('admin'), addSystem);
router.put('/:id', protect, authorize('admin'), updateSystem);
router.delete('/:id', protect, authorize('admin'), deleteSystem);

module.exports = router;
