// Use Cases - Application Business Rules
import { injectable, inject } from 'inversify';
import bcrypt from 'bcrypt';
import { User } from '../entities/User';
import { UserRepository } from '../interfaces/UserRepository';
import { TYPES } from '../types';

export interface CreateUserRequest {
  email: string;
  name: string;
  password: string;
}

export interface CreateUserResponse {
  success: boolean;
  user?: User;
  error?: string;
}

@injectable()
export class CreateUserUseCase {
  constructor(@inject(TYPES.UserRepository) private userRepository: UserRepository) {}

  async execute(request: CreateUserRequest): Promise<CreateUserResponse> {
    try {
      // Validate password before hashing
      const passwordRegex = /^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z\d]{8,}$/;
      if (!passwordRegex.test(request.password)) {
        return {
          success: false,
          error: 'Invalid password. Password must be at least 8 characters with letters and numbers.'
        };
      }

      // Hash password
      const saltRounds = 12;
      const passwordHash = await bcrypt.hash(request.password, saltRounds);

      // Tạo User entity
      const user = new User(
        '', // ID sẽ được tạo bởi repository
        request.email,
        request.name,
        passwordHash,
        new Date()
      );

      // Kiểm tra business rules (password đã được validate ở trên)
      if (!user.isValidEmail() || !user.isNameValid()) {
        return {
          success: false,
          error: 'Invalid user data. Please check email and name.'
        };
      }

      // Kiểm tra email đã tồn tại chưa
      const existingUser = await this.userRepository.findByEmail(request.email);
      if (existingUser) {
        return {
          success: false,
          error: 'User with this email already exists'
        };
      }

      // Lưu user
      const savedUser = await this.userRepository.save(user);

      return {
        success: true,
        user: savedUser
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to create user'
      };
    }
  }
}

