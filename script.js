// Database Initialization
let memDB = {};
const safeSet = (k, v) => { try { localStorage.setItem(k, v); } catch(e) { memDB[k] = String(v); } };
const safeGet = (k) => { try { return localStorage.getItem(k) || memDB[k]; } catch(e) { return memDB[k]; } };
const safeDel = (k) => { try { localStorage.removeItem(k); } catch(e) { delete memDB[k]; } };

const API_URL = window.location.protocol === 'file:' ? 'http://localhost:5001/api' : '/api';
window.dbCached = null;

const syncDB = async () => {
    try {
        const usersRes = await fetch(`${API_URL}/users`);
        const users = await usersRes.json();

        const complaintsRes = await fetch(`${API_URL}/complaints`);
        const complaints = await complaintsRes.json();

        const workersRes = await fetch(`${API_URL}/workers`);
        const workers = await workersRes.json();

        const logsRes = await fetch(`${API_URL}/logs`);
        const logs = await logsRes.json();

        const timetableBoysRes = await fetch(`${API_URL}/timetable/Boys`);
        const timetableBoys = await timetableBoysRes.json();

        const timetableGirlsRes = await fetch(`${API_URL}/timetable/Girls`);
        const timetableGirls = await timetableGirlsRes.json();

        window.dbCached = {
            users,
            complaints,
            workers,
            logs,
            timetable: {
                Boys: timetableBoys,
                Girls: timetableGirls
            }
        };
    } catch (err) {
        console.error("Sync database failed", err);
        throw err;
    }
};

const initDB = () => {
    try {
        if (!safeGet('hostelDB')) {
            const initialDB = {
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
            
            initialDB.users.forEach(u => {
                if(u.role === 'Student' && u.departureTime) {
                    initialDB.logs.push({
                        studentId: u.id, studentName: u.name, room: u.room, hostel: u.hostel, 
                        type: 'Departure', time: format12Hour(u.departureTime), 
                        date: new Date().toLocaleDateString(), day: new Date().toLocaleDateString('en-US', { weekday: 'long' }),
                        timestamp: Date.now() - 3600000 // 1 hour ago
                    });
                }
            });

            safeSet('hostelDB', JSON.stringify(initialDB));
        }
    } catch(e) {
        console.error("Local DB setup failed", e);
    }
};

const getDB = () => {
    if (window.dbCached) return window.dbCached;
    
    // Fallback in case sync fails
    let db = null;
    try {
        db = JSON.parse(safeGet('hostelDB'));
    } catch(e) { console.error("DB Parse error", e); }
    
    if (!db) return { users: [], complaints: [], timetable: { Boys: {}, Girls: {} }, workers: [], logs: [] };
    return db;
};

const getRoomOccupancy = (hostel, room) => {
    const db = getDB();
    return db.users.filter(u => u.role === 'Student' && u.hostel === hostel && u.room === room).length;
};

// State Management
let currentUser = null;
let currentTab = 'home';
window.adminActiveHostel = 'Boys';

// UI Helpers
const $ = id => document.getElementById(id);

const format12Hour = (timeStr) => {
    if (!timeStr) return "";
    let [hours, minutes] = timeStr.split(':');
    hours = parseInt(hours, 10);
    let ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    return `${hours}:${minutes} ${ampm}`;
};

const showScreen = id => {
    document.querySelectorAll('.screen').forEach(el => {
        el.classList.add('hide');
        el.classList.remove('active');
    });
    $(id).classList.remove('hide');
    $(id).classList.add('active');
};

const notify = (msg, type = 'success') => {
    const container = $('notification-container');
    const notif = document.createElement('div');
    notif.className = `notification ${type}`;
    notif.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
        <span>${msg}</span>
    `;
    container.appendChild(notif);
    setTimeout(() => {
        notif.classList.add('fade-out');
        setTimeout(() => notif.remove(), 500);
    }, 3000);
};

// Initialization
window.onload = async () => {
    initDB();
    try {
        await syncDB();
    } catch (e) {
        console.error("Using localStorage fallback");
        window.dbCached = JSON.parse(safeGet('hostelDB'));
    }
    
    setTimeout(() => {
        const splash = $('splash-screen');
        splash.classList.add('fade-out');
        setTimeout(() => {
            splash.classList.add('hide');
            checkAuth();
        }, 500);
    }, 2500);
};

const checkAuth = async () => {
    const loggedIn = safeGet('currentUser');
    if (loggedIn) {
        currentUser = JSON.parse(loggedIn);
        // Refresh currentUser info from db
        const db = getDB();
        const fresh = db.users.find(u => u.id === currentUser.id);
        if (fresh) {
            currentUser = fresh;
            safeSet('currentUser', JSON.stringify(fresh));
        }
        renderLayout();
    } else {
        renderLogin();
    }
};

const logout = () => {
    safeDel('currentUser');
    currentUser = null;
    renderLogin();
};

// Login Screen
window.loginRoleTab = 'Student';

const renderLogin = () => {
    const app = $('app-container');
    const roleIcon = {
        'Admin': 'fa-user-shield',
        'Warden': 'fa-user-tie',
        'Student': 'fa-user-graduate',
        'Parent': 'fa-user-friends'
    };
    app.innerHTML = `
        <div class="login-wrapper" style="max-width: 450px;">
            <div class="glass-panel" style="padding: 30px;">
                <div class="login-header" style="text-align: center; margin-bottom: 25px;">
                    <div class="logo" style="margin: 0 auto 15px; width: 130px; height: 130px; border-radius: 32px; font-size: 3.5rem;">
                        <i class="fas fa-house-signal"></i>
                    </div>
                    <h1 class="brand-title" style="font-size: 2rem; margin: 0 0 5px;">Strayo</h1>
                    <p class="text-xs" style="color: var(--text-secondary); opacity: 0.8;">Your Trusted Hostel</p>
                </div>
                
                <div class="role-selector" style="display: flex; gap: 8px; margin-bottom: 25px; background: rgba(0,0,0,0.2); border-radius: 12px; padding: 8px; border: 1px solid var(--border-color);">
                    ${['Admin', 'Warden', 'Student', 'Parent'].map(role => `
                        <div class="role-btn" 
                             onclick="setLoginRole('${role}')" 
                             style="flex: 1; text-align: center; padding: 12px 5px; cursor: pointer; border-radius: 8px; transition: all 0.3s ease; ${window.loginRoleTab === role ? 'background: var(--accent); color: white; box-shadow: 0 4px 15px var(--accent-glow);' : 'color: var(--text-secondary);'} ${window.loginRoleTab !== role ? 'hover:background: rgba(255,255,255,0.05);' : ''}">
                             <i class="fas ${roleIcon[role]}" style="font-size: 1.1rem; margin-bottom: 6px; display: block;"></i>
                             <span style="font-size: 0.75rem; font-weight: 500;">${role}</span>
                        </div>
                    `).join('')}
                </div>

                <form id="loginForm">
                    <div class="form-group">
                        <label>${window.loginRoleTab} Username</label>
                        <input type="text" id="username" class="form-control" required placeholder="Enter ID">
                    </div>
                    <div class="form-group">
                        <label>Password</label>
                        <input type="password" id="password" class="form-control" required placeholder="••••••••">
                    </div>
                    <button type="submit" class="btn" style="margin-top: 10px;">
                        <i class="fas fa-sign-in-alt"></i> Access ${window.loginRoleTab} Dashboard
                    </button>
                    ${window.loginRoleTab === 'Admin' ? `
                    <p class="text-xs text-center" style="margin-top: 15px; color: var(--text-secondary);">Demo ID: <strong style="color:var(--text-primary)">admin</strong>, Pass: <strong style="color:var(--text-primary)">123</strong></p>` : ''}
                    ${window.loginRoleTab === 'Warden' ? `
                    <p class="text-xs text-center" style="margin-top: 15px; color: var(--text-secondary);">Demo ID: <strong style="color:var(--text-primary)">warden_b</strong> or <strong style="color:var(--text-primary)">warden_g</strong>, Pass: <strong style="color:var(--text-primary)">123</strong></p>` : ''}
                    ${window.loginRoleTab === 'Student' ? `
                    <p class="text-xs text-center" style="margin-top: 15px; color: var(--text-secondary);">Demo ID: <strong style="color:var(--text-primary)">student1</strong>, Pass: <strong style="color:var(--text-primary)">123</strong></p>` : ''}
                    ${window.loginRoleTab === 'Parent' ? `
                    <p class="text-xs text-center" style="margin-top: 15px; color: var(--text-secondary);">Demo ID: <strong style="color:var(--text-primary)">parent1</strong>, Pass: <strong style="color:var(--text-primary)">123</strong></p>` : ''}
                </form>
            </div>
        </div>
    `;
    showScreen('app-container');

    $('loginForm').onsubmit = async (e) => {
        e.preventDefault();
        const user = $('username').value.trim().toLowerCase();
        const pass = $('password').value;
        
        try {
            const res = await fetch(`${API_URL}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username: user, password: pass, role: window.loginRoleTab })
            });

            if (res.ok) {
                const found = await res.json();
                currentUser = found;
                safeSet('currentUser', JSON.stringify(found));
                notify(`Welcome, ${found.name}!`);
                currentTab = 'home';
                await syncDB();
                renderLayout();
            } else {
                notify(`Invalid ${window.loginRoleTab} credentials`, 'error');
            }
        } catch (err) {
            console.error(err);
            notify('Server connection error. Using local mock login.', 'warning');
            
            // local mockup fallback
            const db = getDB();
            const found = db.users.find(u => u.username === user && u.password === pass && u.role === window.loginRoleTab);
            if (found) {
                currentUser = found;
                safeSet('currentUser', JSON.stringify(found));
                notify(`Welcome, ${found.name}!`);
                currentTab = 'home';
                renderLayout();
            } else {
                notify(`Invalid credentials`, 'error');
            }
        }
    };
};

window.setLoginRole = (role) => {
    window.loginRoleTab = role;
    renderLogin();
};

// Main Layout Renderer
const renderLayout = () => {
    const app = $('app-container');
    
    let navItems = '';
    if (currentUser.role === 'Admin') {
        navItems = `
            <a class="nav-item ${currentTab === 'home'?'active':''}" onclick="switchTab('home')"><i class="fas fa-home"></i><span>Home</span></a>
            <a class="nav-item ${currentTab === 'profile'?'active':''}" onclick="switchTab('profile')"><i class="fas fa-user"></i><span>Profile</span></a>
            <a class="nav-item ${currentTab === 'register'?'active':''}" onclick="switchTab('register')"><i class="fas fa-book"></i><span>Master Register</span></a>
            <a class="nav-item ${currentTab === 'food'?'active':''}" onclick="switchTab('food')"><i class="fas fa-utensils"></i><span>Food Menu</span></a>
        `;
    } else if (currentUser.role === 'Warden') {
        navItems = `
            <a class="nav-item ${currentTab === 'home'?'active':''}" onclick="switchTab('home')"><i class="fas fa-users"></i><span>Students</span></a>
            <a class="nav-item ${currentTab === 'inout'?'active':''}" onclick="switchTab('inout')"><i class="fas fa-directions"></i><span>In/Out</span></a>
            <a class="nav-item ${currentTab === 'attendance'?'active':''}" onclick="switchTab('attendance')"><i class="fas fa-clipboard-check"></i><span>Attendance</span></a>
            <a class="nav-item ${currentTab === 'register'?'active':''}" onclick="switchTab('register')"><i class="fas fa-book"></i><span>Register</span></a>
            <a class="nav-item ${currentTab === 'food'?'active':''}" onclick="switchTab('food')"><i class="fas fa-utensils"></i><span>Food</span></a>
        `;
    } else if (currentUser.role === 'Student') {
        navItems = `
            <a class="nav-item ${currentTab === 'home'?'active':''}" onclick="switchTab('home')"><i class="fas fa-user"></i><span>Profile</span></a>
            <a class="nav-item ${currentTab === 'register'?'active':''}" onclick="switchTab('register')"><i class="fas fa-book"></i><span>My Logs</span></a>
            <a class="nav-item ${currentTab === 'complaints'?'active':''}" onclick="switchTab('complaints')"><i class="fas fa-bullhorn"></i><span>Complaints</span></a>
            <a class="nav-item ${currentTab === 'food'?'active':''}" onclick="switchTab('food')"><i class="fas fa-utensils"></i><span>Food</span></a>
        `;
    } else if (currentUser.role === 'Parent') {
         navItems = `
            <a class="nav-item ${currentTab === 'home'?'active':''}" onclick="switchTab('home')"><i class="fas fa-child"></i><span>Child Info</span></a>
            <a class="nav-item ${currentTab === 'food'?'active':''}" onclick="switchTab('food')"><i class="fas fa-utensils"></i><span>Food Menu</span></a>
        `;
    }

    app.innerHTML = `
        <div class="dashboard">
            <div class="top-bar">
                <div>
                    <h3 style="margin:0; font-size: 1.2rem;">${currentUser.role} Panel</h3>
                    <span class="text-xs text-accent">${currentUser.hostel ? currentUser.hostel + ' Hostel' : ''}</span>
                </div>
                <div class="user-info">
                    <div class="avatar">${currentUser.name.charAt(0)}</div>
                    <button onclick="logout()" class="btn btn-danger" style="padding: 8px 12px; width:auto; font-size:0.8rem;"><i class="fas fa-sign-out-alt"></i></button>
                </div>
            </div>
            <div class="content-area" id="main-content">
                <!-- Tab Content -->
            </div>
            <div class="bottom-nav">
                ${navItems}
            </div>
        </div>
    `;
    
    renderTabContent();
    showScreen('app-container');
};

window.switchTab = (tab) => {
    currentTab = tab;
    renderLayout();
};

const renderTabContent = () => {
    const area = $('main-content');
    const db = getDB();
    
    if (currentTab === 'food') {
        let hostel = 'Boys';
        if (currentUser.role === 'Admin') {
            hostel = window.adminActiveHostel;
        } else if (currentUser.role === 'Parent') {
            const child = db.users.find(u => u.id === currentUser.childId);
            hostel = child ? child.hostel : 'Boys';
        } else {
            hostel = currentUser.hostel || 'Boys';
        }
        
        const tt = db.timetable[hostel] || db.timetable['Boys'] || {};
        const mealTimes = {
            Breakfast: "07:30 AM - 09:00 AM",
            Lunch: "01:00 PM - 02:30 PM",
            Snacks: "04:30 PM - 05:30 PM",
            Dinner: "07:30 PM - 09:00 PM"
        };
        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
        
        let foodHTML = days.map(day => `
            <div class="card mb-3">
                <h3 class="card-header" style="background:var(--accent); color:white;">${day}</h3>
                <div style="padding:15px;">
                    ${Object.keys(mealTimes).map(meal => `
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; border-bottom:1px solid rgba(0,0,0,0.05); padding-bottom:8px;">
                           <div style="flex:1;">
                                <strong style="font-size:0.9rem; color:var(--accent);">${meal}</strong>
                                <p class="text-xs" style="opacity:0.6;">${mealTimes[meal]}</p>
                            </div>
                            <div style="flex:2; text-align:right;">
                                ${currentUser.role === 'Admin' ? 
                                    `<input type="text" id="tt_${hostel}_${day}_${meal}" value="${(tt[day] && tt[day][meal]) || ''}" class="form-control" style="font-size:0.8rem; padding:5px;">` : 
                                    `<span style="font-weight:600; font-size:0.85rem;">${(tt[day] && tt[day][meal]) || ''}</span>`
                                }
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `).join('');

        area.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px;">
                <h2><i class="fas fa-utensils text-accent"></i> ${hostel} Food Menu</h2>
                ${currentUser.role === 'Admin' ? `<button onclick="saveTimetable('${hostel}')" class="btn" style="width:auto; padding:8px 15px; font-size:0.75rem;"><i class="fas fa-save"></i> Save</button>` : ''}
            </div>
            ${currentUser.role === 'Admin' ? `
                <div style="display:flex; gap:10px; margin-bottom:15px;">
                    <button onclick="switchHostelMenu('Boys')" class="btn ${hostel==='Boys'?'':'subtle'}" style="flex:1; font-size:0.8rem;">Boys Hostel</button>
                    <button onclick="switchHostelMenu('Girls')" class="btn ${hostel==='Girls'?'':'subtle'}" style="flex:1; font-size:0.8rem;">Girls Hostel</button>
                </div>
            ` : ''}
            <div class="mt-2">
                ${foodHTML}
            </div>
        `;
        return;
    }

if (currentUser.role === 'Admin' && currentTab === 'profile') {
        area.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px;">
                <h2><i class="fas fa-user-shield text-accent"></i> Admin Profile</h2>
                <button onclick="switchTab('home')" class="btn" style="width:auto; padding:8px 15px; font-size:0.8rem;"><i class="fas fa-arrow-left"></i> Back</button>
            </div>
            <div class="card">
                <div class="form-group text-center">
                    <label>Profile Photo</label>
                    <img id="admin_photo_preview" src="${currentUser.photo || 'https://api.dicebear.com/7.x/avataaars/svg?seed='+currentUser.name}" class="photo-upload-preview">
                    <input type="file" id="admin_profile_photo" accept="image/*" onchange="previewAdminPhoto()" style="display:none;">
                    <button onclick="$('admin_profile_photo').click()" class="btn btn-outline" style="width:auto; padding:8px 15px; font-size:0.8rem; margin-top:10px;"><i class="fas fa-camera"></i> Choose Photo</button>
                </div>
                <div class="form-group">
                    <label>Full Name</label>
                    <input type="text" id="admin_name" class="form-control" value="${currentUser.name}">
                </div>
                <div class="form-group">
                    <label>Username</label>
                    <input type="text" id="admin_username" class="form-control" value="${currentUser.username}">
                </div>
                <div class="form-group">
                    <label>Phone</label>
                    <input type="text" id="admin_phone" class="form-control" value="${currentUser.phone || ''}">
                </div>
                <div class="form-group">
                    <label>New Password</label>
                    <input type="password" id="admin_password" class="form-control" placeholder="Leave blank to keep current">
                </div>
                <div class="form-group">
                    <label>Confirm Password</label>
                    <input type="password" id="admin_confirm_password" class="form-control" placeholder="Confirm new password">
                </div>
                <button onclick="updateAdminProfile()" class="btn btn-success mt-2"><i class="fas fa-save"></i> Save Profile</button>
            </div>
        `;
        return;
    }

    if (currentUser.role === 'Admin' && currentTab === 'home') {
        const students = db.users.filter(u => u.role === 'Student');
        const boysStudents = students.filter(u => u.hostel === 'Boys').length;
        const girlsStudents = students.filter(u => u.hostel === 'Girls').length;
        
        const workers = db.workers || [];
        const boysWorkers = workers.filter(w => w.hostel === 'Boys').length;
        const girlsWorkers = workers.filter(w => w.hostel === 'Girls').length;

        const pendingComplaints = db.complaints.filter(c => c.status === 'Pending').length;
        
        const boysList = students.filter(u => u.hostel === 'Boys');
        const girlsList = students.filter(u => u.hostel === 'Girls');
        
        const boysStudentListHTML = boysList.map(s => `
            <div class="detail-row">
                <div style="display:flex; align-items:center; gap:10px;">
                    <div class="avatar" style="width:30px; height:30px; font-size:0.8rem; border-radius:8px;">${s.name.charAt(0)}</div>
                    <span class="detail-label" style="font-weight:600;">${s.name}</span>
                </div>
                <span class="detail-value" style="font-size:0.75rem; color:var(--text-secondary);">Room ${s.room}</span>
            </div>
        `).join('') || '<p class="text-xs">No boys registered.</p>';

        const girlsStudentListHTML = girlsList.map(s => `
            <div class="detail-row">
                <div style="display:flex; align-items:center; gap:10px;">
                    <div class="avatar" style="width:30px; height:30px; font-size:0.8rem; border-radius:8px; background:#ec4899;">${s.name.charAt(0)}</div>
                    <span class="detail-label" style="font-weight:600;">${s.name}</span>
                </div>
                <span class="detail-value" style="font-size:0.75rem; color:var(--text-secondary);">Room ${s.room}</span>
            </div>
        `).join('') || '<p class="text-xs">No girls registered.</p>';

        const workerListHTML = workers.map(w => `
            <div class="detail-row">
                <div style="display:flex; align-items:center; gap:10px; flex:1;">
                    <div class="avatar" style="width:30px; height:30px; font-size:0.8rem; border-radius:8px; background:var(--text-secondary);">${w.name.charAt(0)}</div>
                    <div>
                        <span class="detail-label" style="font-weight:600; display:block;">${w.name}</span>
                        <span class="text-xs" style="opacity:0.6; font-size:0.65rem;">${w.phone || 'No phone'}</span>
                    </div>
                </div>
                <div style="display:flex; align-items:center; gap:8px;">
                    <span class="detail-value" style="font-size:0.65rem; border:1px solid var(--accent-glow); padding:2px 6px; border-radius:6px; background:var(--accent-glow); color:var(--accent); white-space:nowrap;">${w.role} (${w.hostel})</span>
                    <button onclick="editWorkerPrompt(${w.id})" style="border:none; background:transparent; color:var(--accent); cursor:pointer; font-size:0.8rem; opacity:0.6;" title="Edit"><i class="fas fa-edit"></i></button>
                    <button onclick="deleteWorker(${w.id})" style="border:none; background:transparent; color:var(--danger); cursor:pointer; font-size:0.8rem; opacity:0.6;" title="Delete"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        `).join('') || '<p class="text-xs">No workers registered.</p>';

        area.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
                <h2 style="margin:0;">Dashboard Overview</h2>
                <span class="status-badge status-resolved" style="background:rgba(79, 70, 229, 0.1); color:var(--accent);"><i class="fas fa-shield-halved"></i> System Secure</span>
            </div>

            <div class="grid-4 mt-2">
                <div class="card text-center" style="border-top: 4px solid #3b82f6; padding: 15px;">
                    <i class="fas fa-mars text-accent" style="font-size:1.5rem; margin-bottom:10px; color:#3b82f6;"></i>
                    <h3 style="font-size: 1.8rem; margin-bottom:5px;">${boysStudents}</h3>
                    <p class="text-xs" style="text-transform:uppercase; letter-spacing:1px; font-weight:700;">Boys Students</p>
                </div>
                <div class="card text-center" style="border-top: 4px solid #ec4899; padding: 15px;">
                    <i class="fas fa-venus" style="font-size:1.5rem; margin-bottom:10px; color:#ec4899;"></i>
                    <h3 style="font-size: 1.8rem; margin-bottom:5px;">${girlsStudents}</h3>
                    <p class="text-xs" style="text-transform:uppercase; letter-spacing:1px; font-weight:700;">Girls Students</p>
                </div>
                <div class="card text-center" style="border-top: 4px solid #6366f1; padding: 15px;">
                    <i class="fas fa-user-tie" style="font-size:1.5rem; margin-bottom:10px; color:#6366f1;"></i>
                    <h3 style="font-size: 1.8rem; margin-bottom:5px;">${boysWorkers}</h3>
                    <p class="text-xs" style="text-transform:uppercase; letter-spacing:1px; font-weight:700;">Boys Workers</p>
                </div>
                <div class="card text-center" style="border-top: 4px solid #8b5cf6; padding: 15px;">
                    <i class="fas fa-user-nurse" style="font-size:1.5rem; margin-bottom:10px; color:#8b5cf6;"></i>
                    <h3 style="font-size: 1.8rem; margin-bottom:5px;">${girlsWorkers}</h3>
                    <p class="text-xs" style="text-transform:uppercase; letter-spacing:1px; font-weight:700;">Girls Workers</p>
                </div>
            </div>

            <div class="grid-2 mt-2">
                <div class="card" style="padding:0; overflow:hidden;">
                    <div class="card-header" style="padding:15px; margin-bottom:0; background:rgba(59, 130, 246, 0.05); color:#3b82f6; font-size:0.9rem; display:flex; justify-content:space-between; align-items:center;">
                        <span><i class="fas fa-male"></i> Boys Hostel List</span>
                        <input type="text" id="admin_boys_search" onkeyup="filterAdminStudents('Boys')" placeholder="🔍 Search..." style="width:100px; font-size:0.7rem; padding:4px 8px; border-radius:8px; border:1px solid #e2e8f0;">
                    </div>
                    <div id="admin_boys_list" style="padding:15px; max-height:250px; overflow-y:auto;">
                        ${boysStudentListHTML}
                    </div>
                </div>
                <div class="card" style="padding:0; overflow:hidden;">
                    <div class="card-header" style="padding:15px; margin-bottom:0; background:rgba(236, 72, 153, 0.05); color:#ec4899; font-size:0.9rem; display:flex; justify-content:space-between; align-items:center;">
                        <span><i class="fas fa-female"></i> Girls Hostel List</span>
                        <input type="text" id="admin_girls_search" onkeyup="filterAdminStudents('Girls')" placeholder="🔍 Search..." style="width:100px; font-size:0.7rem; padding:4px 8px; border-radius:8px; border:1px solid #e2e8f0;">
                    </div>
                    <div id="admin_girls_list" style="padding:15px; max-height:250px; overflow-y:auto;">
                        ${girlsStudentListHTML}
                    </div>
                </div>
            </div>

            <div class="card mt-2" style="padding:0; overflow:hidden;">
                <div class="card-header" style="padding:15px; margin-bottom:0; background:rgba(99, 102, 241, 0.05); color:var(--accent); font-size:1rem; display:flex; justify-content:space-between; align-items:center;">
                    <span><i class="fas fa-users-cog"></i> Staff & Workers Directory</span>
                    <button onclick="addWorkerPrompt()" class="btn" style="width:auto; padding:5px 12px; font-size:0.75rem; background:var(--accent); color:white;"><i class="fas fa-plus"></i> Add Worker</button>
                </div>
                <div class="grid-2" style="padding:15px; gap: 0 20px;">
                    ${workerListHTML}
                </div>
            </div>
            
            <div class="card mt-2" style="padding:0; overflow:hidden;">
                <div class="card-header" style="padding:15px; margin-bottom:0; background:rgba(16, 185, 129, 0.05); color:var(--success); font-size:1rem; display:flex; justify-content:space-between; align-items:center;">
                    <span><i class="fas fa-bed"></i> Room Availability & Capacity</span>
                    <span class="text-xs" style="opacity:0.6;">Red: Full | Yellow: Partial | Green: Empty</span>
                </div>
                <div style="padding:20px;">
                    <div class="mb-2">
                        <h4 style="font-size:0.85rem; margin-bottom:10px; color:#3b82f6;"><i class="fas fa-male"></i> Boys Hostel Rooms</h4>
                        <div style="display:grid; grid-template-columns: repeat(5, 1fr); gap:10px;">
                            ${['101', '102', '103', '104', '105', '201', '202', '203', '204', '205'].map(r => {
                                const count = getRoomOccupancy('Boys', r);
                                const statusColor = count >= 4 ? 'var(--danger)' : (count > 0 ? 'var(--warning)' : 'var(--success)');
                                return `<div style="border:1px solid #e2e8f0; border-radius:10px; padding:8px; text-align:center; background: ${count >= 4 ? 'rgba(239,68,68,0.05)' : 'white'}">
                                    <span style="display:block; font-size:0.75rem; font-weight:700;">${r}</span>
                                    <span style="font-size:0.6rem; color:${statusColor}; font-weight:800;">${count}/4</span>
                                </div>`;
                            }).join('')}
                        </div>
                    </div>
                    <div class="mt-3">
                        <h4 style="font-size:0.85rem; margin-bottom:10px; color:#ec4899;"><i class="fas fa-female"></i> Girls Hostel Rooms</h4>
                        <div style="display:grid; grid-template-columns: repeat(5, 1fr); gap:10px;">
                            ${['101', '102', '103', '104', '105', '201', '202', '203', '204', '205'].map(r => {
                                const count = getRoomOccupancy('Girls', r);
                                const statusColor = count >= 4 ? 'var(--danger)' : (count > 0 ? 'var(--warning)' : 'var(--success)');
                                return `<div style="border:1px solid #e2e8f0; border-radius:10px; padding:8px; text-align:center; background: ${count >= 4 ? 'rgba(239,68,68,0.05)' : 'white'}">
                                    <span style="display:block; font-size:0.75rem; font-weight:700;">${r}</span>
                                    <span style="font-size:0.6rem; color:${statusColor}; font-weight:800;">${count}/4</span>
                                </div>`;
                            }).join('')}
                        </div>
                    </div>
                </div>
            </div>

            <div class="grid-2 mt-2">
                <div class="card text-center" style="display:flex; flex-direction:column; justify-content:center; padding:15px;">
                    <i class="fas fa-exclamation-circle text-warning" style="font-size:1.5rem; margin-bottom:10px;"></i>
                    <h3 style="font-size: 1.5rem; margin-bottom:5px;">${pendingComplaints}</h3>
                    <p class="text-xs" style="text-transform:uppercase; letter-spacing:1px; font-weight:700;">Active Complaints</p>
                </div>
                <div class="card" style="display:flex; flex-direction:column; justify-content:center; padding:15px;">
                    <h3 style="font-size: 0.95rem; margin-bottom:5px;"><i class="fas fa-info-circle text-accent"></i> System Status</h3>
                    <p class="text-xs">Capacity: 80 | Occupied: ${boysStudents + girlsStudents} | Available: ${80 - (boysStudents + girlsStudents)}</p>
                </div>
            </div>
        `;
    }

    if (currentUser.role === 'Warden' && currentTab === 'home') {
        const students = db.users.filter(u => u.role === 'Student' && u.hostel === currentUser.hostel);
        let listHTML = students.map(s => `
            <div class="card">
                <div style="display:flex; justify-content:space-between; align-items:flex-start;">
                    <div style="display:flex; gap:15px; align-items:center;">
                        <img src="${s.photo || 'https://api.dicebear.com/7.x/avataaars/svg?seed='+s.name}" class="photo-upload-preview" style="width:60px; height:60px; margin:0;">
                        <div style="flex:1;">
                            <h4 style="margin-bottom:5px;">${s.name} (Room ${s.room})</h4>
                            <p class="text-xs mb-1">Login ID: <span class="text-accent">${s.username}</span></p>
                            <p class="text-xs mb-1">Fees: <span class="${s.fees==='Paid'?'text-success':'text-danger'}">${s.fees}</span></p>
                        </div>
                    </div>
                    <div style="display:flex; gap:8px;">
                        <button onclick="editStudentPrompt(${s.id})" class="btn" style="width:auto; padding:8px; background:rgba(0,0,0,0.05); color:var(--accent);"><i class="fas fa-edit"></i></button>
                        <button onclick="deleteStudent(${s.id})" class="btn btn-danger" style="width:auto; padding:8px; background:rgba(239,68,68,0.1); color:var(--danger);"><i class="fas fa-trash"></i></button>
                    </div>
                </div>
                <div class="mt-2 text-xs">
                    <div style="background:rgba(0,0,0,0.02); padding:10px; border-radius:12px;">
                        <label class="text-xs" style="display:block; margin-bottom:5px; font-weight:700; color:var(--text-secondary);">RECORD MOVEMENT</label>
                        <input type="date" id="date_${s.id}" class="form-control mb-1" style="padding:4px 8px; font-size:0.75rem; height:auto;" value="${new Date().toISOString().split('T')[0]}">
                        
                        <div style="display:flex; gap:10px; margin-top:5px;">
                            <div style="flex:1;">
                                <input type="time" id="dep_${s.id}" value="${s.departureTime}" class="form-control" style="padding:6px; font-size:0.8rem; height:auto;">
                                <button onclick="updateTime(${s.id}, 'departure')" class="btn btn-warning mt-1" style="padding:6px; width:100%; font-size:0.75rem;">Depart</button>
                            </div>
                            <div style="flex:1;">
                                <input type="time" id="arr_${s.id}" value="${s.arrivalTime}" class="form-control" style="padding:6px; font-size:0.8rem; height:auto;">
                                <button onclick="updateTime(${s.id}, 'arrival')" class="btn btn-success mt-1" style="padding:6px; width:100%; font-size:0.75rem;">Arrive</button>
                            </div>
                        </div>
                    </div>
                    ${(s.departureTime && (!s.arrivalTime || s.departureTime > s.arrivalTime)) ? `
                        <button onclick="sendLateAlert(${s.id})" class="btn btn-danger mt-2" style="width:100%; padding:8px; font-size:0.85rem;"><i class="fas fa-bell"></i> Alert Student & Parent (Late)</button>
                    ` : ''}
                </div>
            </div>
        `).join('');

        area.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px;">
                <h2>Manage Students</h2>
                <button onclick="addStudentPrompt()" class="btn" style="width:auto; padding:8px 15px; font-size:0.8rem;"><i class="fas fa-plus"></i> Add User</button>
            </div>
            
            <div class="form-group mb-3">
                <div style="position:relative;">
                    <i class="fas fa-search" style="position:absolute; left:15px; top:50%; transform:translateY(-50%); opacity:0.4;"></i>
                    <input type="text" id="warden_student_search" onkeyup="filterWardenStudents()" class="form-control" placeholder="Search by name or room..." style="padding-left:40px;">
                </div>
            </div>

            <div class="card mb-3" style="padding:0; overflow:hidden;">
                <h3 class="card-header" style="padding:12px 15px; margin-bottom:0; background:rgba(16, 185, 129, 0.05); color:var(--success); font-size:0.9rem;"><i class="fas fa-bed"></i> Room Availability (${currentUser.hostel} Hostel)</h3>
                <div style="padding:15px;">
                    <div style="display:grid; grid-template-columns: repeat(5, 1fr); gap:8px;">
                        ${['101', '102', '103', '104', '105', '201', '202', '203', '204', '205'].map(r => {
                            const count = getRoomOccupancy(currentUser.hostel, r);
                            const statusColor = count >= 4 ? 'var(--danger)' : (count > 0 ? 'var(--warning)' : 'var(--success)');
                            return `<div style="border:1px solid #e2e8f0; border-radius:8px; padding:6px; text-align:center; background: ${count >= 4 ? 'rgba(239,68,68,0.05)' : 'white'}">
                                <span style="display:block; font-size:0.7rem; font-weight:700;">${r}</span>
                                <span style="font-size:0.55rem; color:${statusColor}; font-weight:800;">${count}/4</span>
                            </div>`;
                        }).join('')}
                    </div>
                </div>
            </div>

            ${listHTML || '<p class="text-xs">No students found.</p>'}
        `;
    }

    if (currentUser.role === 'Warden' && currentTab === 'inout') {
        const students = db.users.filter(u => u.role === 'Student' && u.hostel === currentUser.hostel);
        
        area.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px;">
                <h2><i class="fas fa-directions text-warning"></i> In/Out Board</h2>
                <div class="text-xs" style="text-align:right; opacity:0.6;">Quick Movement Recording</div>
            </div>

            <input type="date" id="global_date" class="form-control mb-3" value="${new Date().toISOString().split('T')[0]}" style="background:var(--accent); color:white; font-weight:700;">

            ${students.map(s => {
                const isInside = !s.departureTime || (s.arrivalTime && s.arrivalTime >= s.departureTime);
                return `
                    <div class="card mb-2" style="padding:15px; border-left: 5px solid ${isInside ? 'var(--success)' : 'var(--warning)'};">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                            <div>
                                <strong style="font-size:1rem;">${s.name}</strong>
                                <p class="text-xs">Room ${s.room} | Status: <b style="color:${isInside ? 'var(--success)' : 'var(--warning)'}">${isInside ? 'INSIDE' : 'OUTSIDE'}</b></p>
                            </div>
                            <div style="display:flex; gap:8px;">
                                <div style="display:none;">
                                    <input type="date" id="date_${s.id}" value="${new Date().toISOString().split('T')[0]}">
                                    <input type="time" id="dep_${s.id}" value="${new Date().toTimeString().slice(0,5)}">
                                    <input type="time" id="arr_${s.id}" value="${new Date().toTimeString().slice(0,5)}">
                                </div>
                                <button onclick="quickMove(${s.id}, 'departure')" class="btn" style="background:${!isInside ? 'rgba(0,0,0,0.1)' : 'var(--warning)'}; font-size:0.7rem; padding:8px 12px; width:auto;"><i class="fas fa-sign-out-alt"></i> OUT</button>
                                <button onclick="quickMove(${s.id}, 'arrival')" class="btn" style="background:${isInside ? 'rgba(0,0,0,0.1)' : 'var(--success)'}; font-size:0.7rem; padding:8px 12px; width:auto;"><i class="fas fa-sign-in-alt"></i> IN</button>
                            </div>
                        </div>
                    </div>
                `;
            }).join('')}
        `;
    }

    if (currentUser.role === 'Warden' && currentTab === 'attendance') {
        const students = db.users.filter(u => u.role === 'Student' && u.hostel === currentUser.hostel);
        const inside = students.filter(s => !s.departureTime || (s.arrivalTime && s.arrivalTime >= s.departureTime));
        const outside = students.filter(s => s.departureTime && (!s.arrivalTime || s.departureTime > s.arrivalTime));
        
        area.innerHTML = `
            <h2><i class="fas fa-chart-pie text-success"></i> Attendance Overview</h2>
            <div class="grid-2 mb-3">
                <div class="card text-center" style="border-bottom: 4px solid var(--success);">
                    <h3 style="font-size:1.8rem; color:var(--success);">${inside.length}</h3>
                    <p class="text-xs">Present (Inside)</p>
                </div>
                <div class="card text-center" style="border-bottom: 4px solid var(--warning);">
                    <h3 style="font-size:1.8rem; color:var(--warning);">${outside.length}</h3>
                    <p class="text-xs">Absent (Outside)</p>
                </div>
            </div>

            <div class="card mt-2">
                <h3 class="card-header">Presence Summary</h3>
                ${students.map(s => {
                    const isInside = !s.departureTime || (s.arrivalTime && s.arrivalTime >= s.departureTime);
                    return `
                        <div class="detail-row">
                            <span>${s.name} (Room ${s.room})</span>
                            <span class="status-badge ${isInside ? 'status-resolved' : 'status-pending'}" style="font-size:0.65rem;">
                                ${isInside ? 'INSIDE' : 'OUTSIDE'}
                            </span>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    }

    if (currentUser.role === 'Warden' && currentTab === 'complaints') {
        const complaints = db.complaints.filter(c => c.hostel === currentUser.hostel);
        let listHTML = complaints.map(c => `
            <div class="card">
                <div class="card-header">
                    <strong>${c.title}</strong>
                    <span class="status-badge status-${c.status.toLowerCase()}">${c.status}</span>
                </div>
                <p class="text-xs mb-2">${c.desc}</p>
                ${c.status === 'Pending' ? `
                    <div style="display:flex; gap:10px;">
                        <input type="text" id="reply_${c.id}" class="form-control" placeholder="Type reply..." style="padding:8px;">
                        <button onclick="resolveComplaint(${c.id})" class="btn" style="width:auto; padding:8px 15px;">Resolve</button>
                    </div>
                ` : `<p class="text-xs" style="color:var(--success); border-top:1px solid var(--border-color); padding-top:10px; margin-top:10px;">Reply: ${c.reply}</p>`}
            </div>
        `).join('');
        area.innerHTML = `<h2>Student Complaints</h2><div class="mt-2">${listHTML || '<p class="text-xs">No complaints.</p>'}</div>`;
    }

    if (currentUser.role === 'Student') {
        if (currentTab === 'home') {
            const me = db.users.find(u => u.id === currentUser.id) || currentUser;
            const alertsHtml = (me.alerts && me.alerts.length > 0) ? `
                <div class="card" style="border-color: var(--danger); background: rgba(239, 68, 68, 0.1);">
                    <h3 class="text-danger mb-2" style="font-size:1rem;"><i class="fas fa-exclamation-triangle"></i> NOTIFICATION FROM WARDEN</h3>
                    ${me.alerts.map(a => `<p class="text-xs mb-1" style="color: #fca5a5;">- ${a}</p>`).join('')}
                    <button onclick="clearMyAlerts(${me.id})" class="btn btn-danger mt-2" style="padding:6px 12px; font-size:0.8rem; width:auto;">Acknowledge</button>
                </div>
            ` : '';

            area.innerHTML = `
                ${alertsHtml}
                <div class="card text-center" style="padding-top:30px;">
                    <img src="${me.photo || 'https://api.dicebear.com/7.x/avataaars/svg?seed='+me.name}" class="photo-upload-preview">
                    <h2>${me.name}</h2>
                    <p class="text-xs mb-3">${me.hostel} Hostel - Room ${me.room}</p>
                    
                    <div style="text-align:left;">
                        <div class="detail-row">
                            <span class="detail-label">Fees Status</span>
                            <span class="detail-value ${me.fees==='Paid'?'text-success':'text-danger'}">${me.fees}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">Last Departure</span>
                            <span class="detail-value">${me.departureTime || 'Not recorded'}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">Last Arrival</span>
                            <span class="detail-value">${me.arrivalTime || 'Not recorded'}</span>
                        </div>
                    </div>
                </div>

            `;
        } else if (currentTab === 'complaints') {
            const myComplaints = db.complaints.filter(c => c.studentId === currentUser.id);
            let listHTML = myComplaints.map(c => `
                <div class="card">
                    <div class="card-header">
                        <strong>${c.title}</strong>
                        <span class="status-badge status-${c.status.toLowerCase()}">${c.status}</span>
                    </div>
                    <p class="text-xs">${c.desc}</p>
                    ${c.reply ? `<div class="mt-2 pt-2" style="border-top:1px solid var(--border-color);"><p class="text-xs text-accent">Warden Reply: ${c.reply}</p></div>` : ''}
                </div>
            `).join('');
            
            area.innerHTML = `
                <h2>My Complaints</h2>
                <div class="card mt-2">
                    <h3 class="card-header">Submit New Complaint</h3>
                    <input type="text" id="comp_title" class="form-control mb-2" placeholder="Subject">
                    <textarea id="comp_desc" class="form-control mb-2" rows="3" placeholder="Describe the issue..."></textarea>
                    <button onclick="submitComplaint()" class="btn">Submit</button>
                </div>
                <div class="mt-3">
                    ${listHTML}
                </div>
            `;
        }
    }

    if (currentTab === 'register') {
        let logs = (db.logs || []).slice();
        if (currentUser.role === 'Warden') {
            logs = logs.filter(l => l.hostel === currentUser.hostel);
        } else if (currentUser.role === 'Student') {
            logs = logs.filter(l => (l.studentId === currentUser.id) || (l.studentName === currentUser.name));
        }

        const sortedLogs = logs.sort((a,b) => b.timestamp - a.timestamp);

        let tableRows = sortedLogs.map(l => `
            <tr>
                <td style="padding:12px 8px; border-bottom:1px solid var(--border-color); font-size:0.75rem;">
                    <strong>${l.date}</strong><br><span style="opacity:0.6;">${l.day}</span>
                </td>
                <td style="padding:12px 8px; border-bottom:1px solid var(--border-color); font-size:0.8rem; font-weight:600;">
                    ${l.studentName}<br><span style="font-weight:400; font-size:0.7rem; opacity:0.6;">Room ${l.room}</span>
                </td>
                <td style="padding:12px 8px; border-bottom:1px solid var(--border-color); text-align:center;">
                    <span class="status-badge" style="font-size:0.6rem; padding:3px 8px; background:${l.type === 'Departure' ? 'rgba(245,158,11,0.1)' : 'rgba(16,185,129,0.1)'}; color:${l.type === 'Departure' ? 'var(--warning)' : 'var(--success)'}; font-weight:800; border:1px solid ${l.type === 'Departure' ? 'rgba(245,158,11,0.2)' : 'rgba(16,185,129,0.2)'}">
                        ${l.type === 'Departure' ? 'OUT' : 'IN'}
                    </span>
                </td>
                <td style="padding:12px 8px; border-bottom:1px solid var(--border-color); font-weight:800; color:var(--accent); text-align:right; font-size:0.85rem;">
                    ${l.time}
                </td>
            </tr>
        `).join('');

        area.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px;">
                <h2><i class="fas fa-book-open text-accent"></i> Official Register</h2>
                <button onclick="window.print()" class="btn" style="width:auto; padding:8px 15px; font-size:0.75rem; background:var(--text-secondary);"><i class="fas fa-print"></i> Print</button>
            </div>
            <p class="text-xs mb-3">Official movement ledger for ${currentUser.hostel || 'Hostel System'}</p>
            
            <div class="form-group mb-3">
                <div style="position:relative;">
                    <i class="fas fa-search" style="position:absolute; left:15px; top:50%; transform:translateY(-50%); opacity:0.4;"></i>
                    <input type="text" id="register_search" onkeyup="filterRegister()" class="form-control" placeholder="Search by name or room..." style="padding-left:40px;">
                </div>
            </div>

            <div class="card" style="padding:0; overflow:hidden;">
                <table id="register_table" style="width:100%; border-collapse:collapse; text-align:left;">
                    <thead style="background:#f1f5f9; border-bottom:2px solid var(--border-color);">
                        <tr>
                            <th style="padding:12px 8px; font-size:0.7rem; text-transform:uppercase; color:var(--text-secondary);">Date/Day</th>
                            <th style="padding:12px 8px; font-size:0.7rem; text-transform:uppercase; color:var(--text-secondary);">Student</th>
                            <th style="padding:12px 8px; font-size:0.7rem; text-transform:uppercase; color:var(--text-secondary); text-align:center;">Action</th>
                            <th style="padding:12px 8px; font-size:0.7rem; text-transform:uppercase; color:var(--text-secondary); text-align:right;">Time</th>
                        </tr>
                    </thead>
                    <tbody id="register_body">
                        ${tableRows || `<tr><td colspan="4" style="padding:40px; text-align:center; color:var(--text-secondary); font-size:0.8rem;">No entries recorded yet.</td></tr>`}
                    </tbody>
                </table>
            </div>
        `;
        return;
    }

    if (currentUser.role === 'Parent' && currentTab === 'home') {
        const child = db.users.find(u => u.id === currentUser.childId);
        if (!child) {
            area.innerHTML = `<h2>Child Information</h2><p class="text-xs">No linked child found.</p>`;
            return;
        }
        const childComplaints = db.complaints.filter(c => c.studentId === child.id);
        
        const alertsHtml = (child.alerts && child.alerts.length > 0) ? `
            <div class="card" style="border-left: 5px solid var(--danger); background: rgba(239, 68, 68, 0.05); padding:15px;">
                <h3 class="text-danger mb-2" style="font-size:0.9rem; display:flex; align-items:center; gap:8px;">
                    <i class="fas fa-bell"></i> WARDEN NOTIFICATIONS
                </h3>
                <div style="max-height: 250px; overflow-y: auto;">
                    ${child.alerts.slice().reverse().map(a => `
                        <div style="background:white; border:1px solid rgba(0,0,0,0.05); padding:10px; border-radius:8px; margin-bottom:8px; line-height:1.4; font-weight:600; font-size:0.75rem; color: #1e293b;">
                            ${a}
                        </div>
                    `).join('')}
                </div>
            </div>
        ` : '';
        
        area.innerHTML = `
            <h2>Child Information</h2>
            ${alertsHtml}
            <div class="card mt-2 text-center">
                 <img src="${child.photo || 'https://api.dicebear.com/7.x/avataaars/svg?seed='+child.name}" class="photo-upload-preview">
                 <h3>${child.name}</h3>
                 <p class="text-xs">Room ${child.room} | ${child.hostel} Hostel</p>
                 <div style="text-align:left;" class="mt-3">
                    <div class="detail-row"><span class="detail-label">Fees</span><span class="detail-value ${child.fees==='Paid'?'text-success':'text-danger'}">${child.fees}</span></div>
                    <div class="detail-row"><span class="detail-label">Outing Status</span>
                        ${child.departureTime && (!child.arrivalTime || child.departureTime > child.arrivalTime) ? `<span class="detail-value text-warning">Outside (Left: ${child.departureTime})</span>` : `<span class="detail-value text-success">Inside Hostel</span>`}
                    </div>
                 </div>
            </div>
            <div class="card mt-2">
                <h3 class="card-header">Child's Complaints (${childComplaints.length})</h3>
                ${childComplaints.map(c => `
                    <div style="margin-bottom:10px; border-bottom:1px solid rgba(255,255,255,0.05); padding-bottom:10px;">
                        <strong>${c.title}</strong> - <span class="text-xs text-${c.status==='Resolved'?'success':'warning'}">${c.status}</span>
                    </div>
                `).join('') || '<p class="text-xs">No complaints filed.</p>'}
            </div>
        `;
    }
};

// Actions
window.saveTimetable = async (hostel) => {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const meals = ['Breakfast', 'Lunch', 'Snacks', 'Dinner'];
    const bulkTimetable = {};
    
    try {
        days.forEach(day => {
            bulkTimetable[day] = {};
            meals.forEach(meal => {
                const el = $(`tt_${hostel}_${day}_${meal}`);
                if (el) {
                    bulkTimetable[day][meal] = el.value.trim() || '-';
                }
            });
        });

        const res = await fetch(`${API_URL}/timetable/${hostel}/bulk`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ timetable: bulkTimetable })
        });

        if (res.ok) {
            notify(`${hostel} timetable updated!`, 'success');
            await syncDB();
            renderLayout();
        } else {
            notify('Failed to save timetable', 'error');
        }
    } catch (e) {
        console.error("Save failed", e);
        notify('Failed to save changes', 'error');
    }
};

window.resolveComplaint = async (id) => {
    const reply = $(`reply_${id}`).value;
    if(!reply) return notify('Please enter a reply', 'error');
    
    try {
        const res = await fetch(`${API_URL}/complaints/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: 'Resolved', reply })
        });

        if (res.ok) {
            notify('Complaint resolved');
            await syncDB();
            renderLayout();
        } else {
            notify('Failed to resolve complaint', 'error');
        }
    } catch (e) {
        console.error(e);
        notify('Server connection error', 'error');
    }
};

window.submitComplaint = async () => {
    const title = $('comp_title').value;
    const desc = $('comp_desc').value;
    if(!title || !desc) return notify('Fill all fields', 'warning');
    
    try {
        const res = await fetch(`${API_URL}/complaints`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                studentId: currentUser.id,
                hostel: currentUser.hostel,
                title,
                desc
            })
        });

        if (res.ok) {
            notify('Complaint submitted successfully');
            await syncDB();
            renderLayout();
        } else {
            notify('Failed to submit complaint', 'error');
        }
    } catch (e) {
        console.error(e);
        notify('Server connection error', 'error');
    }
};

window.updateTime = async (studentId, type) => {
    const timeVal = $(`${type === 'departure' ? 'dep' : 'arr'}_${studentId}`).value;
    const dateVal = $(`date_${studentId}`).value;
    if(!timeVal || !dateVal) return notify('Select date and time', 'warning');
    
    const db = getDB();
    const student = db.users.find(u => u.id === studentId);
    if(student) {
        const fTime = format12Hour(timeVal);
        const selectedDate = new Date(dateVal);
        const dateStr = selectedDate.toLocaleDateString();
        const dayStr = selectedDate.toLocaleDateString('en-US', { weekday: 'long' });
        
        const threeLineAlert = `
            STATUS: ${type === 'departure' ? 'DEPARTED' : 'RETURNED'}<br>
            TIME: ${fTime}<br>
            DATE: ${dayStr}, ${dateStr}
        `.trim();

        const updatedAlerts = [...(student.alerts || [])];
        updatedAlerts.push(threeLineAlert);

        const updateData = {
            alerts: updatedAlerts
        };

        if (type === 'departure') {
            updateData.departureTime = timeVal;
        } else {
            updateData.arrivalTime = timeVal;
        }

        try {
            // Update student record
            const resUser = await fetch(`${API_URL}/users/${studentId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updateData)
            });

            // Create movement log
            const resLog = await fetch(`${API_URL}/logs`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    studentId,
                    studentName: student.name,
                    room: student.room,
                    hostel: student.hostel,
                    type: type === 'departure' ? 'Departure' : 'Arrival',
                    time: fTime,
                    date: dateStr,
                    day: dayStr,
                    timestamp: selectedDate.getTime()
                })
            });

            if (resUser.ok && resLog.ok) {
                notify(`${type === 'departure'?'Departure':'Arrival'} recorded in Register`);
                await syncDB();
                renderLayout();
            } else {
                notify('Failed to save movement', 'error');
            }
        } catch (e) {
            console.error(e);
            notify('Server connection error', 'error');
        }
    }
};

window.sendLateAlert = async (studentId) => {
    const db = getDB();
    const student = db.users.find(u => u.id === studentId);
    if(student) {
        const fTime = format12Hour(student.departureTime);
        const timeMsg = fTime ? ` since ${fTime}` : "";
        const updatedAlerts = [...(student.alerts || [])];
        updatedAlerts.push(`URGENT: Student has been outside${timeMsg} and has not returned to the hostel. Warden has issued a missing alert!`);

        try {
            const res = await fetch(`${API_URL}/users/${studentId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ alerts: updatedAlerts })
            });

            if (res.ok) {
                notify(`URGENT: Alert SMS sent to Student (${student.phone}) and Parent (${student.parentPhone})!`, 'error');
                await syncDB();
                renderLayout();
            } else {
                notify('Failed to send alert', 'error');
            }
        } catch (e) {
            console.error(e);
            notify('Server connection error', 'error');
        }
    }
};

window.clearMyAlerts = async (studentId) => {
    try {
        const res = await fetch(`${API_URL}/users/${studentId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ alerts: [] })
        });

        if (res.ok) {
            notify('Alerts acknowledged and cleared', 'success');
            await syncDB();
            renderLayout();
        } else {
            notify('Failed to clear alerts', 'error');
        }
    } catch (e) {
        console.error(e);
        notify('Server connection error', 'error');
    }
};

window.addStudentPrompt = () => {
    const area = $('main-content');
    const hostel = currentUser.hostel;
    const roomList = ['101', '102', '103', '104', '105', '201', '202', '203', '204', '205'];
    
    let roomOptions = roomList.map(r => {
        const count = getRoomOccupancy(hostel, r);
        const vacant = 4 - count;
        return `<option value="${r}" ${vacant <= 0 ? 'disabled' : ''}>Room ${r} (${vacant} spots left)</option>`;
    }).join('');

    area.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px;">
            <h2>Add New Student</h2>
            <button onclick="switchTab('home')" class="btn" style="width:auto; padding:8px 15px; font-size:0.8rem;"><i class="fas fa-arrow-left"></i> Back</button>
        </div>
        <div class="card">
            <div class="form-group text-center">
                <label>Student Photo</label>
                <img id="photo_preview" src="https://api.dicebear.com/7.x/avataaars/svg?seed=new" class="photo-upload-preview">
                <input type="file" id="student_photo" accept="image/*" onchange="previewPhoto()" style="display:none;">
                <button onclick="$('student_photo').click()" class="btn btn-outline" style="width:auto; padding:8px 15px; font-size:0.8rem; background: #f1f5f9; color: var(--accent); border: 1px solid var(--accent);"><i class="fas fa-camera"></i> Choose Photo</button>
            </div>
            <div class="form-group">
                <label>Student Name</label>
                <input type="text" id="new_student_name" class="form-control" placeholder="e.g. Charlie">
            </div>
            <div class="form-group">
                <label>Login Username</label>
                <input type="text" id="new_student_username" class="form-control" placeholder="e.g. charlie123">
            </div>
            <div class="form-group">
                <label>Select Room (Max 4 per room)</label>
                <select id="new_student_room" class="form-control">
                    ${roomOptions}
                </select>
            </div>
            <div class="form-group">
                <label>Student Phone</label>
                <input type="text" id="new_student_phone" class="form-control" placeholder="e.g. 8889991111">
            </div>
            <div class="form-group">
                <label>Parent Phone</label>
                <input type="text" id="new_student_parent_phone" class="form-control" placeholder="e.g. 7776665555">
            </div>
            <div class="form-group">
                <label>Fees Status</label>
                <select id="new_student_fees" class="form-control">
                    <option value="Paid">Paid</option>
                    <option value="Pending">Pending</option>
                </select>
            </div>
            <button onclick="saveNewStudent()" class="btn btn-success mt-2"><i class="fas fa-save"></i> Save Student</button>
        </div>
    `;
};

window.previewPhoto = () => {
    const file = $('student_photo').files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            $('photo_preview').src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
};

window.saveNewStudent = async () => {
    const name = $('new_student_name').value;
    const usernameInput = $('new_student_username').value.trim().toLowerCase().replace(/\s+/g, '');
    const room = $('new_student_room').value;
    const phone = $('new_student_phone').value;
    const parentPhone = $('new_student_parent_phone').value;
    const fees = $('new_student_fees').value;
    const photo = $('photo_preview').src;
    
    if(!name || !usernameInput || !room || !phone || !parentPhone) {
        return notify('Please fill all fields', 'warning');
    }
    
    const db = getDB();
    
    if(getRoomOccupancy(currentUser.hostel, room) >= 4) {
        return notify(`Room ${room} is already full (Max 4 students)`, 'error');
    }
    
    if(db.users.some(u => u.username === usernameInput)) {
        return notify('This username is already taken. Try another.', 'error');
    }

    try {
        // Create student
        const resStudent = await fetch(`${API_URL}/users`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username: usernameInput,
                password: '123',
                role: 'Student',
                name: name,
                hostel: currentUser.hostel,
                room: room,
                fees: fees,
                phone: phone,
                parentPhone: parentPhone,
                photo: photo,
                alerts: []
            })
        });

        if (!resStudent.ok) {
            const err = await resStudent.json();
            return notify(err.error || 'Failed to add student', 'error');
        }

        const createdStudent = await resStudent.json();

        // Create parent linked to this student
        const resParent = await fetch(`${API_URL}/users`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username: 'parent_' + usernameInput,
                password: '123',
                role: 'Parent',
                name: name + ' Parent',
                childId: createdStudent.id,
                alerts: []
            })
        });

        if (resStudent.ok && resParent.ok) {
            notify('Student added! Username: ' + usernameInput + ' (Pass: 123)', 'success');
            await syncDB();
            switchTab('home');
        } else {
            notify('Failed to save student', 'error');
        }
    } catch (e) {
        console.error(e);
        notify('Server connection error', 'error');
    }
};

window.editStudentPrompt = (id) => {
    const db = getDB();
    const s = db.users.find(u => u.id === id);
    if(!s) return;
    
    const hostel = s.hostel;
    const roomList = ['101', '102', '103', '104', '105', '201', '202', '203', '204', '205'];
    
    let roomOptions = roomList.map(r => {
        const count = getRoomOccupancy(hostel, r);
        const vacant = (r === s.room) ? (4 - count + 1) : (4 - count);
        return `<option value="${r}" ${s.room === r ? 'selected' : ''} ${vacant <= 0 ? 'disabled' : ''}>Room ${r} (${vacant} spots left)</option>`;
    }).join('');

    const area = $('main-content');
    area.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px;">
            <h2>Edit Student</h2>
            <button onclick="switchTab('home')" class="btn" style="width:auto; padding:8px 15px; font-size:0.8rem;"><i class="fas fa-arrow-left"></i> Back</button>
        </div>
        <div class="card">
            <div class="form-group text-center">
                <label>Student Photo</label>
                <img id="edit_photo_preview" src="${s.photo}" class="photo-upload-preview">
                <input type="file" id="edit_student_photo" accept="image/*" onchange="previewEditPhoto()" style="display:none;">
                <button onclick="$('edit_student_photo').click()" class="btn btn-outline" style="width:auto; padding:8px 15px; font-size:0.8rem; background: #f1f5f9; color: var(--accent); border: 1px solid var(--accent);"><i class="fas fa-camera"></i> Change Photo</button>
            </div>
            <div class="form-group">
                <label>Full Name</label>
                <input type="text" id="edit_student_name" class="form-control" value="${s.name}">
            </div>
            <div class="form-group">
                <label>Select Room (Max 4 per room)</label>
                <select id="edit_student_room" class="form-control">
                    ${roomOptions}
                </select>
            </div>
            <div class="form-group">
                <label>Student Phone</label>
                <input type="text" id="edit_student_phone" class="form-control" value="${s.phone}">
            </div>
            <div class="form-group">
                <label>Parent Phone</label>
                <input type="text" id="edit_student_parent_phone" class="form-control" value="${s.parentPhone}">
            </div>
            <div class="form-group">
                <label>Fees Status</label>
                <select id="edit_student_fees" class="form-control">
                    <option value="Paid" ${s.fees==='Paid'?'selected':''}>Paid</option>
                    <option value="Pending" ${s.fees==='Pending'?'selected':''}>Pending</option>
                </select>
            </div>
            <button onclick="updateStudent(${s.id})" class="btn btn-success mt-2"><i class="fas fa-save"></i> Update Profile</button>
        </div>
    `;
};

window.previewEditPhoto = () => {
    const file = $('edit_student_photo').files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            $('edit_photo_preview').src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
};

window.previewAdminPhoto = () => {
    const file = $('admin_profile_photo').files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            $('admin_photo_preview').src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
};

window.updateAdminProfile = async () => {
    const name = $('admin_name').value.trim();
    const username = $('admin_username').value.trim().toLowerCase();
    const phone = $('admin_phone').value.trim();
    const password = $('admin_password').value;
    const confirmPassword = $('admin_confirm_password').value;
    const photo = $('admin_photo_preview').src;

    if (!name || !username) {
        return notify('Please enter your full name and username', 'warning');
    }
    if (password && password !== confirmPassword) {
        return notify('Passwords do not match', 'warning');
    }

    const db = getDB();
    if (db.users.some(u => u.username === username && u.id !== currentUser.id)) {
        return notify('This username is already taken', 'error');
    }

    const updatePayload = { name, username, phone, photo };
    if (password) {
        updatePayload.password = password;
    }

    try {
        const res = await fetch(`${API_URL}/users/${currentUser.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatePayload)
        });

        if (res.ok) {
            await syncDB();
            const freshDB = getDB();
            currentUser = freshDB.users.find(u => u.id === currentUser.id) || currentUser;
            safeSet('currentUser', JSON.stringify(currentUser));
            notify('Profile updated successfully');
            renderLayout();
        } else {
            const err = await res.json();
            notify(err.error || 'Failed to update profile', 'error');
        }
    } catch (e) {
        console.error(e);
        notify('Server connection error', 'error');
    }
};

window.updateStudent = async (id) => {
    const name = $('edit_student_name').value;
    const room = $('edit_student_room').value;
    const phone = $('edit_student_phone').value;
    const parentPhone = $('edit_student_parent_phone').value;
    const fees = $('edit_student_fees').value;
    const photo = $('edit_photo_preview').src;

    try {
        const resStudent = await fetch(`${API_URL}/users/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, room, phone, parentPhone, fees, photo })
        });

        // Also update parent name for consistency
        const db = getDB();
        const parent = db.users.find(u => u.childId === id);
        let resParentOk = true;
        if (parent) {
            const resParent = await fetch(`${API_URL}/users/${parent.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: name + ' Parent' })
            });
            resParentOk = resParent.ok;
        }

        if (resStudent.ok && resParentOk) {
            notify('Student record updated!');
            await syncDB();
            switchTab('home');
        } else {
            notify('Failed to update student', 'error');
        }
    } catch (e) {
        console.error(e);
        notify('Server connection error', 'error');
    }
};

window.deleteStudent = async (id) => {
    if(!confirm('Are you sure you want to delete this student? This will also remove the parent account.')) return;
    
    try {
        const res = await fetch(`${API_URL}/users/${id}`, {
            method: 'DELETE'
        });

        if (res.ok) {
            notify('Student account deleted');
            await syncDB();
            renderLayout();
        } else {
            notify('Failed to delete student', 'error');
        }
    } catch (e) {
        console.error(e);
        notify('Server connection error', 'error');
    }
};

window.filterRegister = () => {
    const q = $('register_search').value.toLowerCase();
    const rows = document.querySelectorAll('#register_body tr');
    rows.forEach(row => {
        const text = row.innerText.toLowerCase();
        row.style.display = text.includes(q) ? '' : 'none';
    });
};

window.filterWardenStudents = () => {
    const q = $('warden_student_search').value.toLowerCase();
    const cards = document.querySelectorAll('#main-content > .card');
    cards.forEach(card => {
        if (card.querySelector('h4') && !card.querySelector('.fa-bed')) {
            const text = card.innerText.toLowerCase();
            card.style.display = text.includes(q) ? '' : 'none';
        }
    });
};

window.filterAdminStudents = (hostel) => {
    const id = hostel === 'Boys' ? 'admin_boys' : 'admin_girls';
    const q = $(id + '_search').value.toLowerCase();
    const rows = document.querySelectorAll('#' + id + '_list .detail-row');
    rows.forEach(row => {
        const text = row.innerText.toLowerCase();
        row.style.display = text.includes(q) ? '' : 'none';
    });
};

window.switchHostelMenu = (hostel) => {
    window.adminActiveHostel = hostel;
    renderLayout();
};

window.quickMove = async (studentId, type) => {
    const globalDate = $('global_date').value;
    const now = new Date();
    const timeVal = now.toTimeString().slice(0,5);
    
    $(`date_${studentId}`).value = globalDate;
    $(`${type === 'departure' ? 'dep' : 'arr'}_${studentId}`).value = timeVal;
    
    await updateTime(studentId, type);
};

window.addWorkerPrompt = () => {
    const area = $('main-content');
    area.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px;">
            <h2>Add New Staff/Worker</h2>
            <button onclick="switchTab('home')" class="btn" style="width:auto; padding:8px 15px; font-size:0.8rem;"><i class="fas fa-arrow-left"></i> Back</button>
        </div>
        <div class="card">
            <div class="form-group">
                <label>Worker Name</label>
                <input type="text" id="new_worker_name" class="form-control" placeholder="e.g. John Smith">
            </div>
            <div class="form-group">
                <label>Role/Designation</label>
                <input type="text" id="new_worker_role" class="form-control" placeholder="e.g. Guard, Cook, Maintenance">
            </div>
            <div class="form-group">
                <label>Hostel Assignment</label>
                <select id="new_worker_hostel" class="form-control">
                    <option value="Boys">Boys Hostel</option>
                    <option value="Girls">Girls Hostel</option>
                    <option value="Common">Common (Both)</option>
                </select>
            </div>
            <div class="form-group">
                <label>Contact Number (Optional)</label>
                <input type="text" id="new_worker_phone" class="form-control" placeholder="e.g. 9990001111">
            </div>
            <button onclick="saveNewWorker()" class="btn btn-success mt-2"><i class="fas fa-save"></i> Save Worker Details</button>
        </div>
    `;
};

window.saveNewWorker = async () => {
    const name = $('new_worker_name').value;
    const role = $('new_worker_role').value;
    const hostel = $('new_worker_hostel').value;
    const phone = $('new_worker_phone').value;
    
    if(!name || !role) {
        return notify('Please fill Name and Role', 'warning');
    }
    
    try {
        const res = await fetch(`${API_URL}/workers`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: name,
                role: role,
                hostel: hostel,
                phone: phone || ''
            })
        });

        if (res.ok) {
            notify('Worker added to records!', 'success');
            await syncDB();
            switchTab('home');
        } else {
            notify('Failed to add worker', 'error');
        }
    } catch (e) {
        console.error(e);
        notify('Server connection error', 'error');
    }
};

window.deleteWorker = async (id) => {
    if(!confirm('Delete this worker record?')) return;
    
    try {
        const res = await fetch(`${API_URL}/workers/${id}`, {
            method: 'DELETE'
        });

        if (res.ok) {
            notify('Worker record removed');
            await syncDB();
            renderLayout();
        } else {
            notify('Failed to delete worker', 'error');
        }
    } catch (e) {
        console.error(e);
        notify('Server connection error', 'error');
    }
};

window.editWorkerPrompt = (id) => {
    const db = getDB();
    const w = db.workers.find(worker => worker.id === id);
    if(!w) return;

    const area = $('main-content');
    area.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px;">
            <h2>Edit Staff/Worker Details</h2>
            <button onclick="switchTab('home')" class="btn" style="width:auto; padding:8px 15px; font-size:0.8rem;"><i class="fas fa-arrow-left"></i> Back</button>
        </div>
        <div class="card">
            <div class="form-group">
                <label>Worker Name</label>
                <input type="text" id="edit_worker_name" class="form-control" value="${w.name}">
            </div>
            <div class="form-group">
                <label>Role/Designation</label>
                <input type="text" id="edit_worker_role" class="form-control" value="${w.role}">
            </div>
            <div class="form-group">
                <label>Hostel Assignment</label>
                <select id="edit_worker_hostel" class="form-control">
                    <option value="Boys" ${w.hostel === 'Boys' ? 'selected' : ''}>Boys Hostel</option>
                    <option value="Girls" ${w.hostel === 'Girls' ? 'selected' : ''}>Girls Hostel</option>
                    <option value="Common" ${w.hostel === 'Common' ? 'selected' : ''}>Common (Both)</option>
                </select>
            </div>
            <div class="form-group">
                <label>Contact Number</label>
                <input type="text" id="edit_worker_phone" class="form-control" value="${w.phone || ''}">
            </div>
            <button onclick="updateWorker(${w.id})" class="btn btn-success mt-2"><i class="fas fa-save"></i> Update Worker Details</button>
        </div>
    `;
};

window.updateWorker = async (id) => {
    const name = $('edit_worker_name').value;
    const role = $('edit_worker_role').value;
    const hostel = $('edit_worker_hostel').value;
    const phone = $('edit_worker_phone').value;

    if(!name || !role) {
        return notify('Name and Role are required', 'warning');
    }

    try {
        const res = await fetch(`${API_URL}/workers/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, role, hostel, phone })
        });

        if (res.ok) {
            notify('Worker details updated successfully!');
            await syncDB();
            switchTab('home');
        } else {
            notify('Failed to update worker', 'error');
        }
    } catch (e) {
        console.error(e);
        notify('Server connection error', 'error');
    }
};
