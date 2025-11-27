require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const User = require('./models/User');

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connecté ✅"))
  .catch(err => console.error("Erreur connexion MongoDB:", err));

// GET : Retourner tous les utilisateurs
app.get('/users', async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// POST : Ajouter un nouvel utilisateur
app.post('/users', async (req, res) => {
  const newUser = new User(req.body);
  const savedUser = await newUser.save();
  res.json(savedUser);
});

// PUT : Éditer un utilisateur par ID
app.put('/users/:id', async (req, res) => {
  const updatedUser = await User.findByIdAndUpdate(req.params.id, 
req.body, { new: true });
  res.json(updatedUser);
});

// DELETE : Supprimer un utilisateur par ID
app.delete('/users/:id', async (req, res) => {
  const deletedUser = await User.findByIdAndDelete(req.params.id);
  res.json(deletedUser);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Serveur lancé sur 
http://localhost:${PORT}`));

