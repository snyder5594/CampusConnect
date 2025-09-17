// auth.js

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('./db'); // Assume a database connection module

const saltRounds = 10;
const jwtSecret = 'your_jwt_secret'; // Change this to your secret

// Sign-Up Function
async function signUp(username, password) {
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    // Store hashedPassword in the database
    await db.query('INSERT INTO users (username, password) VALUES (?, ?)', [username, hashedPassword]);
}

// Login Function
async function login(username, password) {
    const user = await db.query('SELECT * FROM users WHERE username = ?', [username]);
    if (user && await bcrypt.compare(password, user.password)) {
        const token = jwt.sign({ id: user.id }, jwtSecret, { expiresIn: '1h' });
        return token; // Return JWT token
    }
    throw new Error('Invalid credentials');
}

// Logout Function
function logout(token) {
    // Invalidate the token (implementation depends on how you manage tokens)
}

// Export functions
module.exports = { signUp, login, logout };