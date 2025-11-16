const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { UserType } = require("../utils/constants");
const { OAuth2Client } = require("google-auth-library");

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const getToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: "1h" });
};

const registerUser = async (username, password) => {
  const existingUser = await User.findOne({ where: { username } });
  if (existingUser) throw new Error("User already exists");

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({ username, password: hashedPassword });

  const token = getToken(user.id);

  return { token };
};

const loginUser = async (username, password) => {
  const user = await User.findOne({ where: { username } });
  if (!user) throw new Error("Invalid credentials");

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Error("Invalid credentials");

  const token = getToken(user.id);

  return { token };
};

const loginGoogleUser = async (idToken) => {
  const ticket = await client.verifyIdToken({
    idToken,
    audience: process.env.GOOGLE_CLIENT_ID,
  });

  const payload = ticket.getPayload();

  let user = await User.findOne({ username: payload.email });

  if (!user) {
    user = await User.create({
      googleId: payload.sub,
      username: payload.email,
      password: null,
      type: UserType.GOOGLE,
    });
  }

  const token = getToken(user.id);

  return { token };
};

module.exports = { registerUser, loginUser, loginGoogleUser };
