const express = require('express');
const fs = require('fs');
const path = require('path');

const saeedApp = express();
const saeedPort = 3000;
const saeedUsersFilePath = path.join(__dirname, 'users.json');

saeedApp.use(express.json());

function saeedReadUsers() {
    const saeedRawData = fs.readFileSync(saeedUsersFilePath, 'utf-8');
    return JSON.parse(saeedRawData);
}

function saeedWriteUsers(saeedUsers) {
    fs.writeFileSync(saeedUsersFilePath, JSON.stringify(saeedUsers, null, 2));
}

saeedApp.post('/user', (req, res) => {
    const { name, age, email } = req.body;
    const saeedUsers = saeedReadUsers();

    const saeedEmailExists = saeedUsers.some((saeedUser) => saeedUser.email === email);
    if (saeedEmailExists) {
        return res.json({ message: 'Email already exists.' });
    }

    const saeedNewId = saeedUsers.length > 0 ? saeedUsers[saeedUsers.length - 1].id + 1 : 1;
    const saeedNewUser = { id: saeedNewId, name, age, email };

    saeedUsers.push(saeedNewUser);
    saeedWriteUsers(saeedUsers);

    res.json({ message: 'User added successfully.' });
});

saeedApp.patch('/user/:id', (req, res) => {
    const saeedId = Number(req.params.id);
    const saeedUsers = saeedReadUsers();

    const saeedUserIndex = saeedUsers.findIndex((saeedUser) => saeedUser.id === saeedId);
    if (saeedUserIndex === -1) {
        return res.json({ message: 'User ID not found.' });
    }

    const { name, age, email } = req.body;
    if (name !== undefined) saeedUsers[saeedUserIndex].name = name;
    if (age !== undefined) saeedUsers[saeedUserIndex].age = age;
    if (email !== undefined) saeedUsers[saeedUserIndex].email = email;

    saeedWriteUsers(saeedUsers);

    res.json({ message: 'User updated successfully.' });
});

saeedApp.delete('/user/:id?', (req, res) => {
    const saeedId = Number(req.params.id || req.body.id);
    const saeedUsers = saeedReadUsers();

    const saeedUserIndex = saeedUsers.findIndex((saeedUser) => saeedUser.id === saeedId);
    if (saeedUserIndex === -1) {
        return res.json({ message: 'User ID not found.' });
    }

    saeedUsers.splice(saeedUserIndex, 1);
    saeedWriteUsers(saeedUsers);

    res.json({ message: 'User deleted successfully.' });
});

saeedApp.get('/user/getByName', (req, res) => {
    const saeedName = req.query.name;
    const saeedUsers = saeedReadUsers();

    const saeedUser = saeedUsers.find((saeedUser) => saeedUser.name === saeedName);
    if (!saeedUser) {
        return res.json({ message: 'User name not found.' });
    }

    res.json(saeedUser);
});

saeedApp.get('/user/filter', (req, res) => {
    const saeedMinAge = Number(req.query.minAge);
    const saeedUsers = saeedReadUsers();

    const saeedFilteredUsers = saeedUsers.filter((saeedUser) => saeedUser.age >= saeedMinAge);
    if (saeedFilteredUsers.length === 0) {
        return res.json({ message: 'no user found' });
    }

    res.json(saeedFilteredUsers);
});

saeedApp.get('/user/:id', (req, res) => {
    const saeedId = Number(req.params.id);
    const saeedUsers = saeedReadUsers();

    const saeedUser = saeedUsers.find((saeedUser) => saeedUser.id === saeedId);
    if (!saeedUser) {
        return res.json({ message: 'User not found.' });
    }

    res.json(saeedUser);
});

saeedApp.get('/user', (req, res) => {
    const saeedUsers = saeedReadUsers();
    res.json(saeedUsers);
});

saeedApp.listen(saeedPort, () => {
    console.log(`Server running on http://localhost:${saeedPort}`);
});
