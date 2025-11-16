const {
  registerUser,
  loginUser,
  loginGoogleUser,
} = require("../services/authService");

const register = async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await registerUser(username, password);
    res
      .status(201)
      .send({ message: "User registered successfully", userId: user.id });
  } catch (err) {
    res.status(400).send({ message: err.message });
  }
};

const login = async (req, res) => {
  const { username, password } = req.body;

  try {
    const { token } = await loginUser(username, password);
    res.send({ message: "User logged in successfully", token });
  } catch (err) {
    res.status(400).send({ message: err.message });
  }
};

const loginGoogle = async (req, res) => {
  const { idToken } = req.body;

  try {
    const { token } = await loginGoogleUser(idToken);
    res.send({ message: "Google user logged in successfully", token });
  } catch (err) {
    res.status(400).send({ message: err.message });
  }
};

module.exports = { register, login, loginGoogle };
