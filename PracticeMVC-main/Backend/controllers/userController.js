const express = require('express');
const path = require('path');
const {User} = require('../models')

const app = express();

app.use(express.json({ limit: '10mb' }));
app.use(express.static(path.join(__dirname)));

app.post('/api/users', async (req, res) => {
  try {
    const { login, password, name, profilePhoto, photoMimeType } = req.body;
    if (!login || !password || !name) {
      return res.status(400).json({ error: 'All fields required' });
    }
    res.json(user);
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ error: 'Login exists' });
    }
    res.status(400).json({ error: 'Error creating user' });
  }
});

app.delete('/api/users/:id', async (req, res) => {
  try {
    console.log('DELETE request for user ID:', req.params.id); // Логируем запрос

    const user = await findId(req.params.id);

    if (!user) {
      console.log('User not found');
      return res.status(404).json({ error: 'User not found' });
    }
    
    await user.destroy();
    console.log('User deleted successfully');
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ error: 'Error deleting user: ' + error.message });
  }
});