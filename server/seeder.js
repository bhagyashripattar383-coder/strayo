const fs = require('fs');
const path = require('path');
const { query } = require('./database');

async function initDatabase() {
    try {
        console.log("🔄 Starting database initialization/verification...");
        
        // 1. Read schema.sql and execute it to ensure tables exist
        const schemaPath = path.join(__dirname, 'schema.sql');
        const schemaSql = fs.readFileSync(schemaPath, 'utf8');
        
        // Split by semicolon, filter out empty queries and comment blocks
        const queries = schemaSql
            .split(';')
            .map(q => q.trim())
            .filter(q => q.length > 0 && !q.startsWith('--') && !q.startsWith('/*'));
            
        for (let q of queries) {
            try {
                await query(q);
            } catch (err) {
                // Ignore errors related to existing database/tables/use, log others
                if (!err.message.includes("database exists") && !err.message.includes("already exists")) {
                    console.warn(`⚠️ Warning running schema query: ${q.substring(0, 50)}... Error: ${err.message}`);
                }
            }
        }
        console.log("✅ Schema verified / tables created.");

        // 2. Check if the database has seed data (using users table as reference)
        const usersCount = await query('SELECT COUNT(*) as count FROM users');
        const count = usersCount[0] ? usersCount[0].count : 0;
        
        if (count === 0) {
            console.log("🌱 Database is empty. Seeding default data from hostel_db.json...");
            const dataPath = path.join(__dirname, 'hostel_db.json');
            const seedData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
            
            // Seed users
            if (seedData.users && seedData.users.length > 0) {
                for (let user of seedData.users) {
                    await query(
                        `INSERT INTO users (id, username, password, role, name, hostel, room, fees, phone, parentPhone, departureTime, arrivalTime, photo, childId, alerts) 
                         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                        [
                            user.id,
                            user.username,
                            user.password,
                            user.role,
                            user.name,
                            user.hostel,
                            user.room,
                            user.fees,
                            user.phone,
                            user.parentPhone,
                            user.departureTime,
                            user.arrivalTime,
                            user.photo,
                            user.childId,
                            JSON.stringify(user.alerts || [])
                        ]
                    );
                }
                console.log(`👤 Seeded ${seedData.users.length} users.`);
            }
            
            // Seed timetable
            if (seedData.timetable) {
                for (let hostel of Object.keys(seedData.timetable)) {
                    const hostelData = seedData.timetable[hostel];
                    await query(
                        `INSERT INTO timetable (hostel, data) VALUES (?, ?)`,
                        [hostel, JSON.stringify(hostelData)]
                    );
                }
                console.log(`📅 Seeded timetable data.`);
            }
            
            // Seed complaints
            if (seedData.complaints && seedData.complaints.length > 0) {
                for (let c of seedData.complaints) {
                    await query(
                        `INSERT INTO complaints (id, studentId, hostel, title, \`desc\`, status, reply) 
                         VALUES (?, ?, ?, ?, ?, ?, ?)`,
                        [c.id, c.studentId, c.hostel, c.title, c.desc, c.status, c.reply]
                    );
                }
                console.log(`📝 Seeded ${seedData.complaints.length} complaints.`);
            }
            
            // Seed workers
            if (seedData.workers && seedData.workers.length > 0) {
                for (let w of seedData.workers) {
                    await query(
                        `INSERT INTO workers (id, name, role, hostel, phone) 
                         VALUES (?, ?, ?, ?, ?)`,
                        [w.id, w.name, w.role, w.hostel, w.phone]
                    );
                }
                console.log(`👷 Seeded ${seedData.workers.length} workers.`);
            }
            
            // Seed logs
            if (seedData.logs && seedData.logs.length > 0) {
                for (let l of seedData.logs) {
                    await query(
                        `INSERT INTO logs (id, studentId, studentName, room, hostel, type, time, date, day, timestamp) 
                         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                        [l.id, l.studentId, l.studentName, l.room, l.hostel, l.type, l.time, l.date, l.day, l.timestamp]
                    );
                }
                console.log(`📊 Seeded ${seedData.logs.length} logs.`);
            }
            console.log("🎉 Database seeding completed successfully!");
        } else {
            console.log("ℹ️ Database already has data. Skipping seed.");
        }
    } catch (error) {
        console.error("❌ Database initialization failed:", error);
    }
}

module.exports = { initDatabase };
