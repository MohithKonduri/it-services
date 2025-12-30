const db = require('../db');

// Create Request (HOD)
exports.createRequest = async (req, res) => {
    const { type, description } = req.body;
    try {
        await db.query(
            'INSERT INTO requests (hod_id, request_type, description) VALUES (?, ?, ?)',
            [req.user.id, type, description]
        );
        res.status(201).json({ message: 'Request submitted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

// Get HOD's requests
exports.getMyRequests = async (req, res) => {
    try {
        const [requests] = await db.query('SELECT * FROM requests WHERE hod_id = ? ORDER BY created_at DESC', [req.user.id]);
        res.json(requests);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

// Get All Requests (Dean)
exports.getAllRequests = async (req, res) => {
    try {
        const [requests] = await db.query(`
            SELECT r.*, u.name as hod_name, u.department 
            FROM requests r 
            JOIN users u ON r.hod_id = u.id 
            ORDER BY r.created_at DESC
        `);
        res.json(requests);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

// Approve/Reject Request (Dean)
exports.updateDeanStatus = async (req, res) => {
    const { id } = req.params;
    const { status } = req.body; // 'approved' or 'rejected'
    try {
        await db.query('UPDATE requests SET dean_status = ? WHERE id = ?', [status, id]);
        res.json({ message: `Request ${status}` });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

// Get Approved Requests (Admin)
exports.getApprovedRequests = async (req, res) => {
    try {
        const [requests] = await db.query(`
            SELECT r.*, u.name as hod_name, u.department 
            FROM requests r 
            JOIN users u ON r.hod_id = u.id 
            WHERE r.dean_status = 'approved' AND r.admin_status != 'completed'
            ORDER BY r.created_at DESC
        `);
        res.json(requests);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

// Update Admin Status (Admin - Complete/In Progress)
exports.updateAdminStatus = async (req, res) => {
    const { id } = req.params;
    const { status } = req.body; // 'in_progress', 'completed'
    try {
        await db.query('UPDATE requests SET admin_status = ? WHERE id = ?', [status, id]);
        res.json({ message: `Request status updated to ${status}` });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};
