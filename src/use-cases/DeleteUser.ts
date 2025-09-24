// Use Cases - DeleteUser
import { injectable, inject } from 'inversify';
import { UserRepository } from '../interfaces/UserRepository';
import { TYPES } from '../types';

export interface DeleteUserRequest {
  id: string;
}

export interface DeleteUserResponse {
  success: boolean;
  error?: string;
}

@injectable()
export class DeleteUserUseCase {
  constructor(
    @inject(TYPES.UserRepository) private userRepository: UserRepository
  ) {}

  async execute(request: DeleteUserRequest): Promise<DeleteUserResponse> {
    try {
      // Check if user exists first
      const existingUser = await this.userRepository.findById(request.id);
      
      if (!existingUser) {
        return {
          success: false,
          error: 'User not found'
        };
      }

      const success = await this.userRepository.delete(request.id);
      
      if (success) {
        return {
          success: true
        };
      } else {
        return {
          success: false,
          error: 'Failed to delete user'
        };
      }
    } catch (error) {
      return {
        success: false,
        error: 'Failed to delete user'
      };
    }
  }
}
