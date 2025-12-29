const mysql = require('mysql2/promise');

async function init() {
    console.log('Attempting to connect with user: root');
    try {
        const connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '2004',
        });

        console.log('Connected! Creating database...');
        await connection.query('CREATE DATABASE IF NOT EXISTS furniture_db');
        await connection.query('USE furniture_db');

        await connection.query(`
      CREATE TABLE IF NOT EXISTS recent_works (
        id INT AUTO_INCREMENT PRIMARY KEY,
        category VARCHAR(50) NOT NULL,
        image_path VARCHAR(255) NOT NULL,
        alt_text VARCHAR(100),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

        console.log('Database initialized successfully');
        await connection.end();
        process.exit(0);
    } catch (err) {
        console.error('Error initializing database:', err.message);
        process.exit(1);
    }
}

init();
