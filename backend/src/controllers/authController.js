import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';

// Common Response Function
const sendResponse = (res, status, success, message, data = null) => {
  res.status(status).json({
    success,
    message,
    data
  });
};

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return sendResponse(res, 400, false, 'User already exists');
    }

    const user = await User.create({ name, email, password });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret', { expiresIn: '1d' });

    sendResponse(res, 201, true, 'User registered successfully', {
      token,
      user: { id: user._id, name: user.name, email: user.email }
    });

  } catch (error) {
    sendResponse(res, 500, false, error.message);
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
      return sendResponse(res, 401, false, 'Invalid email or password');
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret', { expiresIn: '1d' });

    sendResponse(res, 200, true, 'Login successful', {
      token,
      user: { id: user._id, name: user.name, email: user.email }
    });

  } catch (error) {
    sendResponse(res, 500, false, error.message);
  }
};
