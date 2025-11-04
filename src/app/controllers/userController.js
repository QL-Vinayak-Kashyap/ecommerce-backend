const userService = require('../services/userService');

const registerUser = async (req, res) => {
  try {
    const { username, password, email } = req.body;
    const user = await userService.registerUser({ username, password, email });
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;
    const token = await userService.loginUser({ username, password });
    res.status(200).json({ token });
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
};

module.exports = { registerUser, loginUser };