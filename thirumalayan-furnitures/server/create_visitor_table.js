const db = require('./db');

async function createVisitorTable() {
    try {
        console.log("Connected to database...");

        const createTableQuery = `
            CREATE TABLE IF NOT EXISTS visitor_logs (
                id INT AUTO_INCREMENT PRIMARY KEY,
                ip_address VARCHAR(45),
                location VARCHAR(255),
                device VARCHAR(100),
                visit_time DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `;

        await db.query(createTableQuery);
        console.log("visitor_logs table created or already exists.");

        process.exit(0);
    } catch (err) {
        console.error("Error creating table:", err);
        process.exit(1);
    }
}

createVisitorTable();
