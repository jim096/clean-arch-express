// Unit Tests - Test business logic independently
import { User } from '../src/entities/User';

describe('User Entity', () => {
  test('should create a valid user', () => {
    const user = new User('1', 'test@example.com', 'John Doe', new Date());
    
    expect(user.id).toBe('1');
    expect(user.email).toBe('test@example.com');
    expect(user.name).toBe('John Doe');
  });

  test('should validate email correctly', () => {
    const validUser = new User('1', 'test@example.com', 'John Doe', new Date());
    const invalidUser = new User('2', 'invalid-email', 'John Doe', new Date());
    
    expect(validUser.isValidEmail()).toBe(true);
    expect(invalidUser.isValidEmail()).toBe(false);
  });

  test('should validate name correctly', () => {
    const validUser = new User('1', 'test@example.com', 'John Doe', new Date());
    const shortNameUser = new User('2', 'test@example.com', 'J', new Date());
    const longNameUser = new User('3', 'test@example.com', 'A'.repeat(51), new Date());
    
    expect(validUser.isNameValid()).toBe(true);
    expect(shortNameUser.isNameValid()).toBe(false);
    expect(longNameUser.isNameValid()).toBe(false);
  });

  test('should check if user can be created', () => {
    const validUser = new User('1', 'test@example.com', 'John Doe', new Date());
    const invalidUser = new User('2', 'invalid-email', 'J', new Date());
    
    expect(validUser.canBeCreated()).toBe(true);
    expect(invalidUser.canBeCreated()).toBe(false);
  });
});



