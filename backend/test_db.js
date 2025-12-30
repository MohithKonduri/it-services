const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
dotenv.config();

const passwords = ['', 'root', 'password', '123456'];

async function testConnections() {
    for (const pwd of passwords) {
        console.log(`Testing with password: "${pwd}"`);
        try {
            const connection = await mysql.createConnection({
                host: process.env.DB_HOST || 'localhost',
                user: process.env.DB_USER || 'root',
                password: pwd
            });
            console.log(`Success with password: "${pwd}"`);
            await connection.end();
            return;
        } catch (err) {
            console.log(`Failed with password: "${pwd}" - ${err.message}`);
        }
    }
}

testConnections();
