const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const db = require('./db');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const geoip = require('geoip-lite');
const requestIp = require('request-ip');
const axios = require('axios');
app.use(requestIp.mw());

// WhatsApp Configuration
const WHATSAPP_PHONE = '919345994347';
const WHATSAPP_API_KEY = 'REPLACE_WITH_API_KEY'; // User to provide this

// Simple Auth Configuration
const ADMIN_PASSWORD = 'admin123';
const AUTH_TOKEN = 'secure-admin-token-12345'; // In production, use JWT

// Middleware to protect routes
const authMiddleware = (req, res, next) => {
    const token = req.headers['x-admin-token'];
    if (token === AUTH_TOKEN) {
        next();
    } else {
        res.status(401).json({ error: 'Unauthorized' });
    }
};

// Admin Login Endpoint
app.post('/api/login', (req, res) => {
    const { password } = req.body;
    if (password === ADMIN_PASSWORD) {
        res.json({ success: true, token: AUTH_TOKEN });
    } else {
        res.status(401).json({ error: 'Invalid password' });
    }
});

// API to track visit
app.post('/api/track-visit', async (req, res) => {
    try {
        const ip = req.clientIp || req.ip;
        const geo = geoip.lookup(ip);
        let location = 'Unknown';

        // Handle localhost or private IPs
        if (ip === '::1' || ip === '127.0.0.1' || ip.startsWith('192.168') || ip.startsWith('::ffff:192.168')) {
            location = 'Local Network / Host';
        } else if (geo) {
            location = `${geo.city || ''}, ${geo.country || ''}`;
        }

        const device = (req.headers['user-agent'] || 'Unknown').substring(0, 250);

        await db.query(
            'INSERT INTO visitor_logs (ip_address, location, device) VALUES (?, ?, ?)',
            [ip, location, device]
        );

        // Send WhatsApp Notification
        if (WHATSAPP_API_KEY !== 'REPLACE_WITH_API_KEY') {
            const message = `🔔 New Visitor!\n\n📍 Location: ${location}\n📱 Device: ${device}\n🌐 IP: ${ip}`;
            const encodedMessage = encodeURIComponent(message);
            const url = `https://api.callmebot.com/whatsapp.php?phone=${WHATSAPP_PHONE}&text=${encodedMessage}&apikey=${WHATSAPP_API_KEY}`;

            // Fire and forget - don't await/block response
            axios.get(url).catch(err => console.error('WhatsApp API Error:', err.message));
        }
        res.json({ success: true, location });
    } catch (error) {
        console.error('Error logging visit:', error);
        // Don't fail the client if logging fails
        res.json({ success: false });
    }
});

// API to get logs
app.get('/api/admin/visits', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM visitor_logs ORDER BY visit_time DESC LIMIT 50');
        res.json(rows);
    } catch (error) {
        console.error('Error fetching logs:', error);
        res.status(500).json({ error: 'Failed to fetch logs' });
    }
});

// Ensure uploads directory exists
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir);
}

// Multer Storage Configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

// Routes

// Get all works
app.get('/api/works', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM recent_works ORDER BY created_at DESC');

        // Group by category
        const worksData = {
            "Modular Kitchen": [],
            "TV Showcase": [],
            "Cupboard": [],
            "Wood Door": [],
            "Wood Window": [],
            "PVC Works": [],
            "Aluminium Works": []
        };

        rows.forEach(work => {
            let category = work.category;
            // Map legacy categories if necessary
            // if (category === "Wood Works") category = "Wood Door"; // REMOVED Fallback
            if (category === "Showcase") category = "TV Showcase";
            if (category === "PVC Door") category = "PVC Works";
            if (category === "Window") category = "Aluminium Works";

            if (worksData[category]) {
                worksData[category].push({
                    id: work.id,
                    src: `${req.protocol}://${req.get('host')}/uploads/${path.basename(work.image_path)}`,
                    alt: work.alt_text || work.category
                });
            }
        });

        res.json(worksData);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
});

// Add new work
app.post('/api/works', authMiddleware, upload.single('image'), async (req, res) => {
    try {
        const { category } = req.body;
        const imagePath = req.file ? req.file.path : null;

        if (!category || !imagePath) {
            return res.status(400).json({ error: 'Missing logic' });
        }

        const [result] = await db.query(
            'INSERT INTO recent_works (category, image_path, alt_text) VALUES (?, ?, ?)',
            [category, imagePath, category + ' Image']
        );

        res.json({ success: true, id: result.insertId, src: `${req.protocol}://${req.get('host')}/uploads/${path.basename(imagePath)}` });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
});

// Delete work
app.delete('/api/works/:id', authMiddleware, async (req, res) => {
    try {
        const { id } = req.params;

        // Get file path to delete from disk
        const [rows] = await db.query('SELECT image_path FROM recent_works WHERE id = ?', [id]);
        if (rows.length > 0) {
            const filePath = rows[0].image_path;
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }
        }

        await db.query('DELETE FROM recent_works WHERE id = ?', [id]);
        res.json({ success: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
