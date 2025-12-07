const UserDTO = require("../dtos/UserDTO");
const {
  registerUser,
  loginUser,
  loginGoogleUser,
} = require("../services/authService");

const register = async (req, res) => {
  const { username, password } = req.body;

  try {
    const { token } = await registerUser(username, password);
    const userDTO = new UserDTO(token);

    res.status(201).send({
      message: "User registered successfully",
      user: userDTO,
    });
  } catch (err) {
    res.status(400).send({ message: err.message });
  }
};

const login = async (req, res) => {
  const { username, password } = req.body;

  try {
    const { token } = await loginUser(username, password);
    const userDTO = new UserDTO(token);

    res.send({
      message: "User logged in successfully",
      user: userDTO,
    });
  } catch (err) {
    res.status(400).send({ message: err.message });
  }
};

const loginGoogle = async (req, res) => {
  const { idToken } = req.body;

  try {
    const { token } = await loginGoogleUser(idToken);
    const userDTO = new UserDTO(token);

    res.send({
      message: "Google user logged in successfully",
      user: userDTO,
    });
  } catch (err) {
    res.status(400).send({ message: err.message });
  }
};

module.exports = { register, login, loginGoogle };
