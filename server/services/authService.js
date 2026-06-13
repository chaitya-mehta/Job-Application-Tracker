import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';
import { STATIC_MESSAGES } from '../utils/constants.js';

const register = async (name, email, password) => {
  if (!name || !email || !password) {
    const error = new Error(STATIC_MESSAGES.FILL_FIELDS);
    error.statusCode = 400;
    throw error;
  }

  if (password.length < 6) {
    const error = new Error(STATIC_MESSAGES.PASSWORD_MIN);
    error.statusCode = 400;
    throw error;
  }

  const userExists = await User.findOne({ email });
  if (userExists) {
    const error = new Error(STATIC_MESSAGES.USER_EXISTS);
    error.statusCode = 400;
    throw error;
  }

  const user = await User.create({
    name,
    email,
    password,
  });

  if (!user) {
    const error = new Error(STATIC_MESSAGES.INVALID_USER);
    error.statusCode = 400;
    throw error;
  }

  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    token: generateToken(user._id),
  };
};

const login = async (email, password) => {
  if (!email || !password) {
    const error = new Error(STATIC_MESSAGES.PROVIDE_CREDENTIALS);
    error.statusCode = 400;
    throw error;
  }

  const user = await User.findOne({ email }).select('+password');
  if (user && (await user.matchPassword(password))) {
    return {
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    };
  } else {
    const error = new Error(STATIC_MESSAGES.INVALID_CREDENTIALS);
    error.statusCode = 401;
    throw error;
  }
};

const getProfile = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    const error = new Error(STATIC_MESSAGES.USER_NOT_FOUND);
    error.statusCode = 404;
    throw error;
  }
  return {
    _id: user._id,
    name: user.name,
    email: user.email,
  };
};

export default {
  register,
  login,
  getProfile,
};
