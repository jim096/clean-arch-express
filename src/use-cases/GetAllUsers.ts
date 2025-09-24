// Use Cases - GetAllUsers
import { injectable, inject } from 'inversify';
import { User } from '../entities/User';
import { UserRepository } from '../interfaces/UserRepository';
import { TYPES } from '../types';

export interface GetAllUsersRequest {
  // No specific request parameters needed for getting all users
}

export interface GetAllUsersResponse {
  success: boolean;
  users?: User[];
  error?: string;
}

@injectable()
export class GetAllUsersUseCase {
  constructor(
    @inject(TYPES.UserRepository) private userRepository: UserRepository
  ) {}

  async execute(request: GetAllUsersRequest): Promise<GetAllUsersResponse> {
    try {
      const users = await this.userRepository.findAll();
      
      return {
        success: true,
        users
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to retrieve users'
      };
    }
  }
}
