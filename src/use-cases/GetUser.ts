// Use Cases - Application Business Rules
import { injectable, inject } from 'inversify';
import { User } from '../entities/User';
import { UserRepository } from '../interfaces/UserRepository';
import { TYPES } from '../types';

export interface GetUserRequest {
  id: string;
}

export interface GetUserResponse {
  success: boolean;
  user?: User;
  error?: string;
}

@injectable()
export class GetUserUseCase {
  constructor(@inject(TYPES.UserRepository) private userRepository: UserRepository) {}

  async execute(request: GetUserRequest): Promise<GetUserResponse> {
    try {
      const user = await this.userRepository.findById(request.id);
      
      if (!user) {
        return {
          success: false,
          error: 'User not found'
        };
      }

      return {
        success: true,
        user
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to get user'
      };
    }
  }
}

