// src/services/auth.js

// Mock authentication functions

// For demo purposes, we'll use a delay to simulate network requests
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Mock user storage using localStorage
const USERS_KEY = 'ecommerce_users';
const CURRENT_USER_KEY = 'current_user';

// Helper to get users from localStorage
const getUsers = () => {
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
};

// Helper to save users to localStorage
const saveUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

// Mock authentication functions
export const registerUser = async (name, email, password) => {
  await delay(800); // Simulate network delay
  
  const users = getUsers();
  
  // Check if user already exists
  if (users.find(u => u.email === email)) {
    throw new Error('User with this email already exists');
  }
  
  // Create new user
  const newUser = {
    id: Date.now().toString(),
    name,
    email,
    // In a real app, you would hash the password
    password
  };
  
  // Save user
  users.push(newUser);
  saveUsers(users);
  
  // Store current user (without password)
  const userToReturn = { ...newUser };
  delete userToReturn.password;
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userToReturn));
  
  return userToReturn;
};

export const loginUser = async (email, password) => {
  await delay(800);
  
  const users = getUsers();
  
  // Find user
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    throw new Error('Invalid email or password');
  }
  
  // Store current user (without password)
  const userToReturn = { ...user };
  delete userToReturn.password;
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userToReturn));
  
  return userToReturn;
};

export const logoutUser = async () => {
  await delay(300);
  localStorage.removeItem(CURRENT_USER_KEY);
};

export const getCurrentUser = async () => {
  await delay(300);
  const user = localStorage.getItem(CURRENT_USER_KEY);
  return user ? JSON.parse(user) : null;
};