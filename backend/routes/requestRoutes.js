const express = require('express');
const router = express.Router();
const {
    createRequest,
    getMyRequests,
    getAllRequests,
    updateDeanStatus,
    getApprovedRequests,
    updateAdminStatus
} = require('../controllers/requestController');
const { protect, authorize } = require('../middleware/authMiddleware');

// HOD Routes
router.post('/', protect, authorize('hod'), createRequest);
router.get('/my-requests', protect, authorize('hod'), getMyRequests);

// Dean Routes
router.get('/all', protect, authorize('dean'), getAllRequests);
router.put('/:id/dean-status', protect, authorize('dean'), updateDeanStatus);

// Admin Routes
router.get('/approved', protect, authorize('admin'), getApprovedRequests);
router.put('/:id/admin-status', protect, authorize('admin'), updateAdminStatus);

module.exports = router;
