import bcrypt from 'bcrypt';

import { AppDataSource } from '../../database/data-source.js';
import { User } from '../../database/entities/user.entity.js';

const userRepository = AppDataSource.getRepository(User);

const SALT_ROUNDS = 12;

// Register a new user
export const registerUser = async ({
  username,
  email,
  password,
}) => {
  // Check if username already exists
  const existingUsername = await userRepository.findOne({
    where: { username },
  });

  if (existingUsername) {
    const error = new Error('Username is already taken');
    error.statusCode = 409;
    throw error;
  }

  // Check if email already exists
  const existingEmail = await userRepository.findOne({
    where: { email },
  });

  if (existingEmail) {
    const error = new Error('Email is already registered');
    error.statusCode = 409;
    throw error;
  }

  // Hash password
  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

  // Create user
  const newUser = userRepository.create({
    username,
    email,
    passwordHash,
  });

  // Save user in database
  const savedUser = await userRepository.save(newUser);

  // Remove password hash from response
  const {
    passwordHash: _passwordHash,
    ...publicUser
  } = savedUser;

  return publicUser;
};