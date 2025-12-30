const db = require('../db');

// Get all systems (Admin / Dean)
exports.getAllSystems = async (req, res) => {
    try {
        const [systems] = await db.query('SELECT * FROM systems');
        res.json(systems);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

// Get systems by department (HOD)
exports.getDepartmentSystems = async (req, res) => {
    try {
        // req.user.department comes from JWT middleware
        const [systems] = await db.query('SELECT * FROM systems WHERE department = ?', [req.user.department]);
        res.json(systems);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

// Add new system (Admin)
exports.addSystem = async (req, res) => {
    const { name, department, configuration, status } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO systems (name, department, configuration, status) VALUES (?, ?, ?, ?)',
            [name, department, configuration, status || 'available']
        );
        res.status(201).json({ id: result.insertId, name, department, configuration, status });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

// Update system (Admin)
exports.updateSystem = async (req, res) => {
    const { id } = req.params;
    const { name, department, configuration, status } = req.body;
    try {
        await db.query(
            'UPDATE systems SET name = ?, department = ?, configuration = ?, status = ? WHERE id = ?',
            [name, department, configuration, status, id]
        );
        res.json({ message: 'System updated' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

// Delete system (Admin)
exports.deleteSystem = async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM systems WHERE id = ?', [id]);
        res.json({ message: 'System removed' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

// Get System Analytics (Dean)
exports.getSystemStats = async (req, res) => {
    try {
        const [total] = await db.query('SELECT COUNT(*) as count FROM systems');
        const [available] = await db.query('SELECT COUNT(*) as count FROM systems WHERE status = "available"');
        const [maintenance] = await db.query('SELECT COUNT(*) as count FROM systems WHERE status = "maintenance"');
        const [deptCounts] = await db.query('SELECT department, COUNT(*) as count FROM systems GROUP BY department');

        res.json({
            total: total[0].count,
            available: available[0].count,
            maintenance: maintenance[0].count,
            departmentWise: deptCounts
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};
