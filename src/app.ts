// Main Application Entry Point
import 'reflect-metadata';
import express from 'express';
import cors from 'cors';
import { Container } from './dependency-injection/Container';

require('dotenv').config();

const app = express();
const container = Container.getInstance();
const userController = container.getUserController();

// Middleware
app.use(cors({
  origin: ['http://localhost:4200', 'http://localhost:3000'], // Frontend URLs
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Routes with /api prefix
app.post('/api/users/login', (req, res) => userController.login(req, res));
app.post('/api/users', (req, res) => userController.createUser(req, res));
app.get('/api/users', (req, res) => userController.getAllUsers(req, res));
app.get('/api/users/:id', (req, res) => userController.getUser(req, res));
app.get('/api/users/email/:email', (req, res) => userController.getUserByEmail(req, res));
app.delete('/api/users/:id', (req, res) => userController.deleteUser(req, res));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
  console.log(`\nAPI Endpoints:`);
  console.log(`  Create user: POST http://localhost:${PORT}/api/users`);
  console.log(`  Get all users: GET http://localhost:${PORT}/api/users`);
  console.log(`  Get user by ID: GET http://localhost:${PORT}/api/users/:id`);
  console.log(`  Get user by email: GET http://localhost:${PORT}/api/users/email/:email`);
  console.log(`  Delete user: DELETE http://localhost:${PORT}/api/users/:id`);
  console.log(`  Login: POST http://localhost:${PORT}/api/users/login`);
});

export default app;


