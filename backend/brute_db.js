const mysql = require('mysql2/promise');
const passwords = ['', 'root', 'password', '1234', '123456', 'mysql', 'admin', 'Root@123', 'root123'];
async function findPwd() {
    for (const pwd of passwords) {
        try {
            const conn = await mysql.createConnection({
                host: 'localhost',
                user: 'root',
                password: pwd
            });
            console.log('SUCCESS_PWD:' + pwd);
            await conn.end();
            return;
        } catch (e) {
            console.log('FAILED_PWD:' + pwd + ' - ' + e.message);
        }
    }
    console.log('FAILED_ALL');
}
findPwd();
