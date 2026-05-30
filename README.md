# Stay Smart - Modern Hostel Management App

I have built the requested modern, responsive hostel management web application with a beautiful dark-themed UI.

## How to run
You can open `index.html` directly in your browser.
Because it uses Vanilla JS and Local Storage, it requires no backend server.

## Features Implemented:
1. **Dynamic Splash Screen & Appearance**:
   - The app features a stunning glassmorphism abstract background and a modern neon-styled logo on startup, transitioning smoothly to the login screen.
   - Dark mode UI throughout the app with sleek purple accents and bottom navigation.
2. **Role-Based Login**:
   - Select your role at the login screen. Use the default usernames (password is `123` for all):
     - **Admin**: `admin`
     - **Warden**: `warden_b` (Boys), `warden_g` (Girls)
     - **Student**: `student1` (Girls), `student2` (Boys)
     - **Parent**: `parent1` (Alice's Parent), `parent2` (Bob's Parent)
3. **Dashboards**:
   - **Admin**: View total system statistics and manage global food timetables.
   - **Warden**: Manage students in your assigned hostel. Record their departure and arrival times. If a student is marked to arrive after their Expected Arrival Time (e.g., Bob has expected arrival 18:00, if you log his arrival at 19:00), an **automatic SMS Alert notification** is fired for parents. You can also resolve complaints submitted by students.
   - **Student**: View your profile, fees status, outing history, and submit complaints.
   - **Parent**: Check on your child's fees, real-time outing status across the boundary, and monitor their submitted complaints.

## Custom AI Generated Assets:
- `logo.png`: A sleek, neon-styled minimalist logo.
- `background.png`: Premium dark glassmorphic background for the app.

All changes are saved uniquely in your browser's local storage. To reset everything, just clear site data or clear local storage.
