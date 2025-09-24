// Use Cases - GetUserByEmail
import { injectable, inject } from 'inversify';
import { User } from '../entities/User';
import { UserRepository } from '../interfaces/UserRepository';
import { TYPES } from '../types';

export interface GetUserByEmailRequest {
  email: string;
}

export interface GetUserByEmailResponse {
  success: boolean;
  user?: User;
  error?: string;
}

@injectable()
export class GetUserByEmailUseCase {
  constructor(
    @inject(TYPES.UserRepository) private userRepository: UserRepository
  ) {}

  async execute(request: GetUserByEmailRequest): Promise<GetUserByEmailResponse> {
    try {
      const user = await this.userRepository.findByEmail(request.email);
      
      if (user) {
        return {
          success: true,
          user
        };
      } else {
        return {
          success: false,
          error: 'User not found'
        };
      }
    } catch (error) {
      return {
        success: false,
        error: 'Failed to retrieve user'
      };
    }
  }
}
