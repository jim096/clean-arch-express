// Unit Tests for Use Cases with InversifyJS
import 'reflect-metadata';
import { Container } from '../src/dependency-injection/Container';
import { CreateUserUseCase } from '../src/use-cases/CreateUser';
import { GetUserUseCase } from '../src/use-cases/GetUser';
import { UserRepository } from '../src/interfaces/UserRepository';
import { User } from '../src/entities/User';

// Mock Repository for testing
class MockUserRepository implements UserRepository {
  private users: Map<string, User> = new Map();
  private nextId: number = 1;

  async save(user: User): Promise<User> {
    const id = user.id || this.generateId();
    const newUser = new User(id, user.email, user.name, user.createdAt);
    this.users.set(id, newUser);
    return newUser;
  }

  async findById(id: string): Promise<User | null> {
    return this.users.get(id) || null;
  }

  async findByEmail(email: string): Promise<User | null> {
    for (const user of this.users.values()) {
      if (user.email === email) {
        return user;
      }
    }
    return null;
  }

  async findAll(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  async delete(id: string): Promise<boolean> {
    return this.users.delete(id);
  }

  private generateId(): string {
    return (this.nextId++).toString();
  }
}

describe('Use Cases with InversifyJS', () => {
  let container: Container;
  let mockRepository: MockUserRepository;

  beforeEach(() => {
    // Create a new container for each test
    container = Container.getInstance();
    mockRepository = new MockUserRepository();
    
    // Replace the repository with mock
    const inversifyContainer = container.getContainer();
    inversifyContainer.rebind('UserRepository').toConstantValue(mockRepository);
  });

  describe('CreateUserUseCase', () => {
    test('should create user successfully', async () => {
      const createUserUseCase = container.getCreateUserUseCase();
      
      const result = await createUserUseCase.execute({
        email: 'test@example.com',
        name: 'Test User'
      });

      expect(result.success).toBe(true);
      expect(result.user).toBeDefined();
      expect(result.user?.email).toBe('test@example.com');
      expect(result.user?.name).toBe('Test User');
    });

    test('should fail with invalid email', async () => {
      const createUserUseCase = container.getCreateUserUseCase();
      
      const result = await createUserUseCase.execute({
        email: 'invalid-email',
        name: 'Test User'
      });

      expect(result.success).toBe(false);
      expect(result.error).toBe('Invalid user data');
    });

    test('should fail with duplicate email', async () => {
      const createUserUseCase = container.getCreateUserUseCase();
      
      // Create first user
      await createUserUseCase.execute({
        email: 'duplicate@example.com',
        name: 'First User'
      });

      // Try to create second user with same email
      const result = await createUserUseCase.execute({
        email: 'duplicate@example.com',
        name: 'Second User'
      });

      expect(result.success).toBe(false);
      expect(result.error).toBe('User with this email already exists');
    });
  });

  describe('GetUserUseCase', () => {
    test('should get user successfully', async () => {
      const createUserUseCase = container.getCreateUserUseCase();
      const getUserUseCase = container.getGetUserUseCase();
      
      // Create a user first
      const createResult = await createUserUseCase.execute({
        email: 'test@example.com',
        name: 'Test User'
      });

      expect(createResult.success).toBe(true);
      const userId = createResult.user!.id;

      // Get the user
      const getResult = await getUserUseCase.execute({ id: userId });

      expect(getResult.success).toBe(true);
      expect(getResult.user?.id).toBe(userId);
      expect(getResult.user?.email).toBe('test@example.com');
    });

    test('should fail when user not found', async () => {
      const getUserUseCase = container.getGetUserUseCase();
      
      const result = await getUserUseCase.execute({ id: 'non-existent' });

      expect(result.success).toBe(false);
      expect(result.error).toBe('User not found');
    });
  });
});
