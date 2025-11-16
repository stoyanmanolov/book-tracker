const { registerUser, loginUser } = require('../services/authService');

const register = async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await registerUser(username, password);
    res.status(201).send({ message: 'User registered successfully', userId: user.id });
  } catch (err) {
    res.status(400).send({ message: err.message });
  }
};

const login = async (req, res) => {
  const { username, password } = req.body;

  try {
    const { user, token } = await loginUser(username, password);
    res.send({ message: 'User logged in successfully', token });
  } catch (err) {
    res.status(400).send({ message: err.message });
  }
};

module.exports = { register, login };