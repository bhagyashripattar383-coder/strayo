const express = require('express');
const cors = require('cors');
const { loadDatabase, saveDatabase } = require('./database');

const app = express();
const PORT = process.env.PORT || 5002;

app.use(cors());
app.use(express.json());

// API Routes

// 1. Authentication
app.post('/api/login', (req, res) => {
    const { username, password, role } = req.body;
    const db = loadDatabase();
    const user = db.users.find(
        (u) => u.username.toLowerCase() === username.toLowerCase().trim() &&
               u.password === password &&
               u.role === role
    );
    if (user) {
        res.json(user);
    } else {
        res.status(401).json({ error: 'Invalid credentials' });
    }
});

// 2. Users (Students, Wardens, Parents, Admins)
app.get('/api/users', (req, res) => {
    const { role, hostel } = req.query;
    const db = loadDatabase();
    let filtered = db.users;

    if (role) {
        filtered = filtered.filter((u) => u.role === role);
    }
    if (hostel) {
        filtered = filtered.filter((u) => u.hostel === hostel);
    }

    res.json(filtered);
});

app.get('/api/users/:id', (req, res) => {
    const db = loadDatabase();
    const user = db.users.find((u) => u.id === parseInt(req.params.id));
    if (user) {
        res.json(user);
    } else {
        res.status(404).json({ error: 'User not found' });
    }
});

app.post('/api/users', (req, res) => {
    const {
        username,
        password,
        role,
        name,
        hostel,
        room,
        fees,
        phone,
        parentPhone,
        departureTime,
        arrivalTime,
        photo,
        childId,
        alerts
    } = req.body;

    const db = loadDatabase();
    const usernameInput = username.toLowerCase().trim();

    if (db.users.some((u) => u.username === usernameInput)) {
        return res.status(400).json({ error: 'Username already exists' });
    }

    const newId = Date.now();
    const newUser = {
        id: newId,
        username: usernameInput,
        password: password || '123',
        role,
        name,
        hostel: hostel || null,
        room: room || null,
        fees: fees || 'Pending',
        phone: phone || '',
        parentPhone: parentPhone || '',
        departureTime: departureTime || '',
        arrivalTime: arrivalTime || '',
        photo: photo || `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
        childId: childId !== undefined ? childId : null,
        alerts: alerts || []
    };

    db.users.push(newUser);
    saveDatabase(db);
    res.status(201).json(newUser);
});

app.put('/api/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const db = loadDatabase();
    const idx = db.users.findIndex((u) => u.id === id);

    if (idx === -1) {
        return res.status(404).json({ error: 'User not found' });
    }

    const current = db.users[idx];
    const update = req.body;

    // Merge properties
    db.users[idx] = {
        ...current,
        username: update.username !== undefined ? update.username.toLowerCase().trim() : current.username,
        password: update.password !== undefined ? update.password : current.password,
        role: update.role !== undefined ? update.role : current.role,
        name: update.name !== undefined ? update.name : current.name,
        hostel: update.hostel !== undefined ? update.hostel : current.hostel,
        room: update.room !== undefined ? update.room : current.room,
        fees: update.fees !== undefined ? update.fees : current.fees,
        phone: update.phone !== undefined ? update.phone : current.phone,
        parentPhone: update.parentPhone !== undefined ? update.parentPhone : current.parentPhone,
        departureTime: update.departureTime !== undefined ? update.departureTime : current.departureTime,
        arrivalTime: update.arrivalTime !== undefined ? update.arrivalTime : current.arrivalTime,
        photo: update.photo !== undefined ? update.photo : current.photo,
        childId: update.childId !== undefined ? update.childId : current.childId,
        alerts: update.alerts !== undefined ? update.alerts : current.alerts
    };

    saveDatabase(db);
    res.json(db.users[idx]);
});

app.delete('/api/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const db = loadDatabase();

    const userToDelete = db.users.find((u) => u.id === id);
    if (!userToDelete) {
        return res.status(404).json({ error: 'User not found' });
    }

    // Remove user
    db.users = db.users.filter((u) => u.id !== id);

    // If it's a student, also remove associated parent account
    if (userToDelete.role === 'Student') {
        db.users = db.users.filter((u) => u.childId !== id);
        // Also remove student's complaints
        db.complaints = db.complaints.filter((c) => c.studentId !== id);
    }

    saveDatabase(db);
    res.json({ message: 'User deleted successfully' });
});

// 3. Timetable
app.get('/api/timetable/:hostel', (req, res) => {
    const { hostel } = req.params;
    const db = loadDatabase();
    res.json(db.timetable[hostel] || {});
});

app.post('/api/timetable/:hostel', (req, res) => {
    const { hostel } = req.params;
    const { day, Breakfast, Lunch, Snacks, Dinner } = req.body;
    const db = loadDatabase();

    if (!db.timetable[hostel]) {
        db.timetable[hostel] = {};
    }

    db.timetable[hostel][day] = { Breakfast, Lunch, Snacks, Dinner };
    saveDatabase(db);
    res.json({ message: 'Timetable updated' });
});

// Timetable Bulk Update
app.post('/api/timetable/:hostel/bulk', (req, res) => {
    const { hostel } = req.params;
    const { timetable } = req.body;
    const db = loadDatabase();

    if (!db.timetable[hostel]) {
        db.timetable[hostel] = {};
    }

    db.timetable[hostel] = {
        ...db.timetable[hostel],
        ...timetable
    };

    saveDatabase(db);
    res.json({ message: 'Timetable updated successfully' });
});

// 4. Complaints
app.get('/api/complaints', (req, res) => {
    const { studentId, hostel } = req.query;
    const db = loadDatabase();
    let filtered = db.complaints;

    if (studentId) {
        filtered = filtered.filter((c) => c.studentId === parseInt(studentId));
    }
    if (hostel) {
        filtered = filtered.filter((c) => c.hostel === hostel);
    }

    res.json(filtered);
});

app.post('/api/complaints', (req, res) => {
    const { studentId, hostel, title, desc } = req.body;
    const db = loadDatabase();

    const newComplaint = {
        id: Date.now(),
        studentId: parseInt(studentId),
        hostel,
        title,
        desc,
        status: 'Pending',
        reply: ''
    };

    db.complaints.unshift(newComplaint);
    saveDatabase(db);
    res.status(201).json(newComplaint);
});

app.put('/api/complaints/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { status, reply } = req.body;
    const db = loadDatabase();
    const idx = db.complaints.findIndex((c) => c.id === id);

    if (idx === -1) {
        return res.status(404).json({ error: 'Complaint not found' });
    }

    db.complaints[idx] = {
        ...db.complaints[idx],
        status: status !== undefined ? status : db.complaints[idx].status,
        reply: reply !== undefined ? reply : db.complaints[idx].reply
    };

    saveDatabase(db);
    res.json(db.complaints[idx]);
});

// 5. Workers
app.get('/api/workers', (req, res) => {
    const { hostel } = req.query;
    const db = loadDatabase();
    let filtered = db.workers;

    if (hostel) {
        filtered = filtered.filter((w) => w.hostel === hostel);
    }

    res.json(filtered);
});

app.post('/api/workers', (req, res) => {
    const { name, role, hostel, phone } = req.body;
    const db = loadDatabase();

    const newWorker = {
        id: Date.now(),
        name,
        role,
        hostel,
        phone: phone || ''
    };

    db.workers.push(newWorker);
    saveDatabase(db);
    res.status(201).json(newWorker);
});

app.put('/api/workers/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { name, role, hostel, phone } = req.body;
    const db = loadDatabase();
    const idx = db.workers.findIndex((w) => w.id === id);

    if (idx === -1) {
        return res.status(404).json({ error: 'Worker not found' });
    }

    db.workers[idx] = {
        ...db.workers[idx],
        name: name !== undefined ? name : db.workers[idx].name,
        role: role !== undefined ? role : db.workers[idx].role,
        hostel: hostel !== undefined ? hostel : db.workers[idx].hostel,
        phone: phone !== undefined ? phone : db.workers[idx].phone
    };

    saveDatabase(db);
    res.json(db.workers[idx]);
});

app.delete('/api/workers/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const db = loadDatabase();
    db.workers = db.workers.filter((w) => w.id !== id);
    saveDatabase(db);
    res.json({ message: 'Worker deleted successfully' });
});

// 6. Logs
app.get('/api/logs', (req, res) => {
    const { hostel } = req.query;
    const db = loadDatabase();
    let filtered = db.logs;

    if (hostel) {
        filtered = filtered.filter((l) => l.hostel === hostel);
    }

    filtered.sort((a, b) => b.timestamp - a.timestamp);
    res.json(filtered);
});

app.post('/api/logs', (req, res) => {
    const { studentId, studentName, room, hostel, type, time, date, day, timestamp } = req.body;
    const db = loadDatabase();

    const newLog = {
        id: Date.now(),
        studentId: parseInt(studentId),
        studentName,
        room,
        hostel,
        type,
        time,
        date,
        day,
        timestamp: timestamp || Date.now()
    };

    db.logs.push(newLog);
    saveDatabase(db);
    res.status(201).json(newLog);
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
