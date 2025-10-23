const { Sequelize, DataTypes } = require('sequelize');
const {User} = require('../models')

app.get('/api/users', async (req, res) => {
  try {
    const users = await User.findAll({ order: [['id', 'ASC']] });
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Error loading users' });
  }
});

app.get('/api/users/:id', async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Error loading user' });
  }
});

app.put('/api/users/:id', async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    
    await user.update(req.body);
    res.json(user);
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ error: 'Login exists' });
    }
    res.status(400).json({ error: 'Error updating user' });
  }
});

export async function createUser(login, password, name, profilePhoto, photoMimeType) {
    return await User.create({ 
        login, 
        password, 
        name, 
        profilePhoto, 
        photoMimeType 
    });
}

async function findId(id) {
     return await User.findByPk(id);
};