const express = require('express');

const app = express();
const PORT = 3000;

// MIDDLEWARE 
// Runs on every request
app.use((req, res, next) => {
    const currentTime = new Date().toLocaleString();
    console.log(`Request received at: ${currentTime}`);
    console.log(`${req.method} ${req.url}`);
    next();
});

// Parse JSON data
app.use(express.json());

// DATA
let users = [];

//ROUTES

// Root Route
app.get('/', (req, res) => {
    res.send("Server Running");
});

//GET ALL USERS
app.get('/users', (req, res) => {
    res.json(users);
});

// ADD NEW USER
app.post('/users', (req, res) => {
    const { name, email } = req.body;

    // Validation: missing fields
    if (!name || !email) {
        return res.status(400).send("Name and email are required");
    }

    // Validation: duplicate email
    const existingUser = users.find(user => user.email === email);
    if (existingUser) {
        return res.status(400).send("Email already exists");
    }

    // Create user
    const newUser = {
        id: users.length + 1,
        name,
        email
    };

    users.push(newUser);
    res.status(201).json(newUser);
});

// DELETE USER 
app.delete('/users/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const userIndex = users.findIndex(user => user.id === id);

    if (userIndex === -1) {
        return res.status(404).send("User not found");
    }

    users.splice(userIndex, 1);
    res.send("User deleted successfully");
});

// SERVER 
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});