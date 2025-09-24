// Unit Tests for Repository
import 'reflect-metadata';
import { InMemoryUserRepository } from '../src/frameworks/database/InMemoryUserRepository';
import { User } from '../src/entities/User';

describe('InMemoryUserRepository', () => {
  let repository: InMemoryUserRepository;

  beforeEach(() => {
    repository = new InMemoryUserRepository();
  });

  test('should save and retrieve user', async () => {
    const user = new User('', 'test@example.com', 'Test User', new Date());
    
    const savedUser = await repository.save(user);
    
    expect(savedUser.id).toBeDefined();
    expect(savedUser.email).toBe('test@example.com');
    expect(savedUser.name).toBe('Test User');
  });

  test('should find user by id', async () => {
    const user = new User('', 'test@example.com', 'Test User', new Date());
    const savedUser = await repository.save(user);
    
    const foundUser = await repository.findById(savedUser.id);
    
    expect(foundUser).toBeDefined();
    expect(foundUser?.id).toBe(savedUser.id);
    expect(foundUser?.email).toBe('test@example.com');
  });

  test('should find user by email', async () => {
    const user = new User('', 'test@example.com', 'Test User', new Date());
    await repository.save(user);
    
    const foundUser = await repository.findByEmail('test@example.com');
    
    expect(foundUser).toBeDefined();
    expect(foundUser?.email).toBe('test@example.com');
  });

  test('should return null for non-existent user', async () => {
    const foundUser = await repository.findById('non-existent');
    expect(foundUser).toBeNull();
  });

  test('should return all users', async () => {
    const user1 = new User('', 'user1@example.com', 'User 1', new Date());
    const user2 = new User('', 'user2@example.com', 'User 2', new Date());
    
    await repository.save(user1);
    await repository.save(user2);
    
    const allUsers = await repository.findAll();
    
    expect(allUsers).toHaveLength(2);
    expect(allUsers.map(u => u.email)).toContain('user1@example.com');
    expect(allUsers.map(u => u.email)).toContain('user2@example.com');
  });

  test('should delete user', async () => {
    const user = new User('', 'test@example.com', 'Test User', new Date());
    const savedUser = await repository.save(user);
    
    const deleted = await repository.delete(savedUser.id);
    
    expect(deleted).toBe(true);
    
    const foundUser = await repository.findById(savedUser.id);
    expect(foundUser).toBeNull();
  });

  test('should return false when deleting non-existent user', async () => {
    const deleted = await repository.delete('non-existent');
    expect(deleted).toBe(false);
  });
});
