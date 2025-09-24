import { injectable, inject } from 'inversify';
import { User } from '../entities/User';
import { UserRepository } from '../interfaces/UserRepository';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { TYPES } from '../types';
import { JWT_SECRET, JWT_EXPIRES_IN } from '../config';

export interface LoginUserRequest {
  email: string;
  password: string;
}

export interface LoginUserResponse {
  success: boolean;
  token?: string;
  user?: User;
  error?: string;
}

@injectable()
export class LoginUser {
  constructor(@inject(TYPES.UserRepository) private userRepository: UserRepository) {}

  async execute(request: LoginUserRequest): Promise<LoginUserResponse> {
    try {
      const user = await this.userRepository.findByEmail(request.email);
      
      if (!user) {
        return {
          success: false,
          error: 'Invalid email or password'
        };
      }

      const isPasswordValid = await bcrypt.compare(request.password, user.passwordHash);
      
      if (!isPasswordValid) {
        return {
          success: false,
          error: 'Invalid email or password'
        };
      }

      // Generate JWT token in Use Case layer (Clean Architecture)
      const token = jwt.sign(
        { 
          userId: user.id,
          email: user.email 
        },
        JWT_SECRET,
        { expiresIn: JWT_EXPIRES_IN }
      );

      return {
        success: true,
        token,
        user
      };
    } catch (error) {
      return {
        success: false,
        error: 'Login failed'
      };
    }
  }
}