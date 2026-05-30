const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5001;
const DB_FILE = path.join(__dirname, 'hostel_db.json');

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// ─── DATABASE HELPERS ───────────────────────────────────
function loadDB() {
    try {
        if (fs.existsSync(DB_FILE)) {
            return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
        }
    } catch (e) { console.error('DB read error', e); }
    return getDefaultDB();
}

function saveDB(db) {
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
}

function getDefaultDB() {
    return {
        users: [
            { id: 1, username: 'admin', password: '123', role: 'Admin', name: 'Super Admin', phone: '9999999999', alerts: [] },
            { id: 2, username: 'warden_b', password: '123', role: 'Warden', name: 'John Doe', hostel: 'Boys', alerts: [] },
            { id: 3, username: 'warden_g', password: '123', role: 'Warden', name: 'Jane Smith', hostel: 'Girls', alerts: [] },
            { id: 4, username: 'student1', password: '123', role: 'Student', name: 'Alice', hostel: 'Girls', room: '101', fees: 'Paid', phone: '1234567890', parentPhone: '0987654321', departureTime: '', arrivalTime: '', photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice', alerts: [] },
            { id: 5, username: 'student2', password: '123', role: 'Student', name: 'Bob', hostel: 'Boys', room: '201', fees: 'Pending', phone: '1112223334', parentPhone: '4443332221', departureTime: '08:00', arrivalTime: '', photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob', alerts: [] },
            { id: 6, username: 'parent1', password: '123', role: 'Parent', name: 'Alice Parent', childId: 4, alerts: [] },
            { id: 7, username: 'parent2', password: '123', role: 'Parent', name: 'Bob Parent', childId: 5, alerts: [] }
        ],
        complaints: [
            { id: 1, studentId: 4, hostel: 'Girls', title: 'Fan not working', desc: 'Ceiling fan makes noise', status: 'Pending', reply: '' }
        ],
        timetable: {
            Boys: {
                Monday: { Breakfast: 'Idli Sambar & Chutney', Lunch: 'Veg Thali (Dal, Rice, Roti)', Snacks: 'Tea & Onion Pakoda', Dinner: 'Chapati & Mix Veg Kurma' },
                Tuesday: { Breakfast: 'Lemon Rice & Curd', Lunch: 'Tomato Bath & Papad', Snacks: 'Coffee & Biscuits', Dinner: 'Veg Pulao & Raita' },
                Wednesday: { Breakfast: 'Masala Dosa', Lunch: 'South Indian Meal (Sambar, Rasam)', Snacks: 'Tea & Chivda', Dinner: 'Jeera Rice & Dal Tadka' },
                Thursday: { Breakfast: 'Aloo Paratha & Butter', Lunch: 'North Indian Thali', Snacks: 'Milk & Fruits', Dinner: 'Roti & Bhindi Fry' },
                Friday: { Breakfast: 'Medhu Vada & Sambar', Lunch: 'Paneer Butter Masala & Kulcha', Snacks: 'Tea & Egg Puff', Dinner: 'Veg Fried Rice' },
                Saturday: { Breakfast: 'Bread Jam & Milk', Lunch: 'Veg Dum Biryani', Snacks: 'Coffee & Samosa', Dinner: 'Dal Khichdi & Ghee' },
                Sunday: { Breakfast: 'Puri Sagu', Lunch: 'Special Sunday Feast (Sweets)', Snacks: 'Milk & Special Cake', Dinner: 'Rice & Sambar' }
            },
            Girls: {
                Monday: { Breakfast: 'Set Dosa & Sagu', Lunch: 'Rice, Sambar & Poriyal', Snacks: 'Tea & Biscuits', Dinner: 'Chapati & Dal Fry' },
                Tuesday: { Breakfast: 'Vegetable Upma', Lunch: 'Lemon Rice & Curd Rice', Snacks: 'Sprouted Salad', Dinner: 'Roti & Aloo Gobi' },
                Wednesday: { Breakfast: 'Onion Uttapam', Lunch: 'Veg Thali (Mixed Veg)', Snacks: 'Coffee & Rusk', Dinner: 'Tomato Bath' },
                Thursday: { Breakfast: 'Poha & Jalebi', Lunch: 'South Indian Full Meal', Snacks: 'Tea & Vada Pav', Dinner: 'Jeera Rice & Dal' },
                Friday: { Breakfast: 'Gobi Paratha', Lunch: 'Paneer Matar & Roti', Snacks: 'Milk & Sandwich', Dinner: 'Veg Noodles' },
                Saturday: { Breakfast: 'Idli Vada Combo', Lunch: 'Hydrabadi Veg Biryani', Snacks: 'Tea & Pakoda', Dinner: 'Ghee Rice & Dal' },
                Sunday: { Breakfast: 'Poori Bhaji', Lunch: 'Special Dessert Feast', Snacks: 'Fruit Salad', Dinner: 'Light Curd Rice' }
            }
        },
        workers: [
            { id: 1, name: 'Ramesh Kumar', role: 'Security', hostel: 'Boys', phone: '9988776655' },
            { id: 2, name: 'Suresh Raina', role: 'Maintenance', hostel: 'Boys', phone: '9988776644' },
            { id: 3, name: 'Sunita Devi', role: 'Head Cook', hostel: 'Girls', phone: '9988776633' },
            { id: 4, name: 'Anita Sharma', role: 'Housekeeping', hostel: 'Girls', phone: '9988776622' },
            { id: 5, name: 'Vikram Singh', role: 'Guard', hostel: 'Boys', phone: '9988776611' },
            { id: 6, name: 'Priya Mani', role: 'Warden Asst.', hostel: 'Girls', phone: '9988776600' }
        ],
        logs: []
    };
}

// Initialize DB file if not exists
if (!fs.existsSync(DB_FILE)) {
    saveDB(getDefaultDB());
}

// ─── LOGIN ──────────────────────────────────────────────
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    const db = loadDB();
    const user = db.users.find(u => u.username === username && u.password === String(password));
    if (user) {
        res.json(user);
    } else {
        res.status(401).json({ error: 'Invalid credentials' });
    }
});

// ─── USERS CRUD ─────────────────────────────────────────
app.get('/api/users', (req, res) => {
    const db = loadDB();
    res.json(db.users);
});

app.post('/api/users', (req, res) => {
    const db = loadDB();
    const existing = db.users.find(u => u.username === req.body.username);
    if (existing) return res.status(400).json({ error: 'Username already exists' });
    const newId = db.users.length > 0 ? Math.max(...db.users.map(u => u.id)) + 1 : 1;
    const newUser = { id: newId, ...req.body };
    db.users.push(newUser);
    saveDB(db);
    res.json(newUser);
});

app.put('/api/users/:id', (req, res) => {
    const db = loadDB();
    const idx = db.users.findIndex(u => u.id === parseInt(req.params.id));
    if (idx === -1) return res.status(404).json({ error: 'User not found' });
    db.users[idx] = { ...db.users[idx], ...req.body };
    saveDB(db);
    res.json(db.users[idx]);
});

app.delete('/api/users/:id', (req, res) => {
    const db = loadDB();
    const id = parseInt(req.params.id);
    // Also delete linked parent
    db.users = db.users.filter(u => u.id !== id && u.childId !== id);
    saveDB(db);
    res.json({ success: true });
});

// ─── WORKERS CRUD ───────────────────────────────────────
app.get('/api/workers', (req, res) => {
    const db = loadDB();
    res.json(db.workers);
});

app.post('/api/workers', (req, res) => {
    const db = loadDB();
    const newId = db.workers.length > 0 ? Math.max(...db.workers.map(w => w.id)) + 1 : 1;
    const newWorker = { id: newId, ...req.body };
    db.workers.push(newWorker);
    saveDB(db);
    res.json(newWorker);
});

app.put('/api/workers/:id', (req, res) => {
    const db = loadDB();
    const idx = db.workers.findIndex(w => w.id === parseInt(req.params.id));
    if (idx === -1) return res.status(404).json({ error: 'Worker not found' });
    db.workers[idx] = { ...db.workers[idx], ...req.body };
    saveDB(db);
    res.json(db.workers[idx]);
});

app.delete('/api/workers/:id', (req, res) => {
    const db = loadDB();
    db.workers = db.workers.filter(w => w.id !== parseInt(req.params.id));
    saveDB(db);
    res.json({ success: true });
});

// ─── COMPLAINTS CRUD ────────────────────────────────────
app.get('/api/complaints', (req, res) => {
    const db = loadDB();
    res.json(db.complaints);
});

app.post('/api/complaints', (req, res) => {
    const db = loadDB();
    const newId = db.complaints.length > 0 ? Math.max(...db.complaints.map(c => c.id)) + 1 : 1;
    const newComplaint = { id: newId, status: 'Pending', reply: '', ...req.body };
    db.complaints.push(newComplaint);
    saveDB(db);
    res.json(newComplaint);
});

app.put('/api/complaints/:id', (req, res) => {
    const db = loadDB();
    const idx = db.complaints.findIndex(c => c.id === parseInt(req.params.id));
    if (idx === -1) return res.status(404).json({ error: 'Complaint not found' });
    db.complaints[idx] = { ...db.complaints[idx], ...req.body };
    saveDB(db);
    res.json(db.complaints[idx]);
});

// ─── LOGS CRUD ──────────────────────────────────────────
app.get('/api/logs', (req, res) => {
    const db = loadDB();
    res.json(db.logs || []);
});

app.post('/api/logs', (req, res) => {
    const db = loadDB();
    if (!db.logs) db.logs = [];
    const newLog = { ...req.body };
    db.logs.push(newLog);
    saveDB(db);
    res.json(newLog);
});

// ─── TIMETABLE ──────────────────────────────────────────
app.get('/api/timetable/:hostel', (req, res) => {
    const db = loadDB();
    const hostel = req.params.hostel;
    res.json((db.timetable && db.timetable[hostel]) || {});
});

app.post('/api/timetable/:hostel/bulk', (req, res) => {
    const db = loadDB();
    const hostel = req.params.hostel;
    if (!db.timetable) db.timetable = {};
    db.timetable[hostel] = req.body.timetable;
    saveDB(db);
    res.json({ success: true });
});

// ─── PROFILE ────────────────────────────────────────────
app.get('/api/profile', (req, res) => {
    const db = loadDB();
    const user = db.users.find(u => u.role === 'Warden');
    res.json(user || {});
});

// ─── TEST ───────────────────────────────────────────────
app.get('/test', (req, res) => {
    res.send('TEST WORKING');
});

// ─── START ──────────────────────────────────────────────
app.listen(PORT, () => {
    console.log(`✅ Backend running at http://localhost:${PORT}`);
});