const fs = require('fs');
const path = require('path');
const db = require('./db');
const bcrypt = require('bcryptjs');

const seedDatabase = async () => {
    try {
        // Read schema and execute
        const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
        await db.query(schema);
        console.log("Schema applied.");

        // Check if users exist
        const [users] = await db.query('SELECT * FROM users');
        if (users.length === 0) {
            console.log("Seeding users...");
            const hash = await bcrypt.hash('123456', 10);

            // Generic Admin
            await db.query(`INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)`,
                ['System Admin', 'admin@college.edu', hash, 'admin']);

            // Dean
            await db.query(`INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)`,
                ['Dean Johnson', 'dean@college.edu', hash, 'dean']);

            // HOD CS
            await db.query(`INSERT INTO users (name, email, password, role, department) VALUES (?, ?, ?, ?, ?)`,
                ['HOD CS', 'hod.cs@college.edu', hash, 'hod', 'Computer Science']);

            // HOD IT
            await db.query(`INSERT INTO users (name, email, password, role, department) VALUES (?, ?, ?, ?, ?)`,
                ['HOD IT', 'hod.it@college.edu', hash, 'hod', 'Information Technology']);

            console.log("Users seeded. Default password is '123456'");
        }

        // Seed Systems if empty
        const [systems] = await db.query('SELECT * FROM systems');
        if (systems.length === 0) {
            console.log("Seeding systems...");
            const systemsData = [
                ['Lab-001', 'Computer Science', 'i7, 16GB, 1TB SSD', 'available'],
                ['Lab-002', 'Computer Science', 'i5, 8GB, 512GB SSD', 'in_use'],
                ['Lab-003', 'Computer Science', 'i5, 8GB, 512GB SSD', 'maintenance'],
                ['Staff-001', 'Information Technology', 'i9, 32GB, 2TB SSD', 'in_use']
            ];

            for (let sys of systemsData) {
                await db.query('INSERT INTO systems (name, department, configuration, status) VALUES (?, ?, ?, ?)', sys);
            }
            console.log("Systems seeded.");
        }

        process.exit();
    } catch (error) {
        console.error("Seeding error:", error);
        process.exit(1);
    }
};

seedDatabase();
