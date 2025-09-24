// Frameworks & Drivers - Database Implementation
import { injectable } from 'inversify';
import { User } from '../../entities/User';
import { UserRepository } from '../../interfaces/UserRepository';

@injectable()
export class InMemoryUserRepository implements UserRepository {
  private users: Map<string, User> = new Map();
  private nextId: number = 1;

  async save(user: User): Promise<User> {
    // Tạo ID mới nếu chưa có
    const id = user.id || this.generateId();
    const createdAt = user.createdAt || new Date();
    const newUser = new User(id, user.email, user.name, user.passwordHash, createdAt);
    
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
    const users = Array.from(this.users.values());
    return users;
  }

  async delete(id: string): Promise<boolean> {
    return this.users.delete(id);
  }

  private generateId(): string {
    return (this.nextId++).toString();
  }
}
