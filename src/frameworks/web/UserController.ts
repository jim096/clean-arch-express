// Frameworks & Drivers - Web Controller
import { injectable, inject } from 'inversify';
import { Request, Response } from 'express';
import { CreateUserUseCase, CreateUserRequest } from '../../use-cases/CreateUser';
import { GetUserUseCase, GetUserRequest } from '../../use-cases/GetUser';
import { GetAllUsersUseCase, GetAllUsersRequest } from '../../use-cases/GetAllUsers';
import { GetUserByEmailUseCase, GetUserByEmailRequest } from '../../use-cases/GetUserByEmail';
import { DeleteUserUseCase, DeleteUserRequest } from '../../use-cases/DeleteUser';
import { LoginUser, LoginUserRequest } from '../../use-cases/LoginUser';
import { TYPES } from '../../types';

@injectable()
export class UserController {
  constructor(
    @inject(TYPES.CreateUserUseCase) private createUserUseCase: CreateUserUseCase,
    @inject(TYPES.GetUserUseCase) private getUserUseCase: GetUserUseCase,
    @inject(TYPES.GetAllUsersUseCase) private getAllUsersUseCase: GetAllUsersUseCase,
    @inject(TYPES.GetUserByEmailUseCase) private getUserByEmailUseCase: GetUserByEmailUseCase,
    @inject(TYPES.DeleteUserUseCase) private deleteUserUseCase: DeleteUserUseCase,
    @inject(TYPES.LoginUserUseCase) private loginUserUseCase: LoginUser
  ) {}

  async createUser(req: Request, res: Response): Promise<void> {
    try {
      const { email, name, password } = req.body;

      if (!email || !name || !password) {
        res.status(400).json({
          success: false,
          error: 'Email, name and password are required'
        });
        return;
      }

      const request: CreateUserRequest = { email, name, password };
      const response = await this.createUserUseCase.execute(request);

      if (response.success) {
        res.status(201).json({
          success: true,
          user: {
            id: response.user!.id,
            email: response.user!.email,
            name: response.user!.name,
            createdAt: response.user!.createdAt
            // Không trả về passwordHash vì lý do bảo mật
          }
        });
      } else {
        res.status(400).json({
          success: false,
          error: response.error
        });
      }
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Internal server error'
      });
    }
  }

  async getUser(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      if (!id) {
        res.status(400).json({
          success: false,
          error: 'User ID is required'
        });
        return;
      }

      const request: GetUserRequest = { id };
      const response = await this.getUserUseCase.execute(request);

      if (response.success) {
        res.status(200).json({
          success: true,
          user: {
            id: response.user!.id,
            email: response.user!.email,
            name: response.user!.name,
            createdAt: response.user!.createdAt
          }
        });
      } else {
        res.status(404).json({
          success: false,
          error: response.error
        });
      }
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Internal server error'
      });
    }
  }

  async getAllUsers(req: Request, res: Response): Promise<void> {
    try {
      const request: GetAllUsersRequest = {};
      const response = await this.getAllUsersUseCase.execute(request);

      if (response.success) {
        res.status(200).json({
          success: true,
          users: response.users!.map(user => ({
            id: user.id,
            email: user.email,
            name: user.name,
            createdAt: user.createdAt
          }))
        });
      } else {
        res.status(500).json({
          success: false,
          error: response.error
        });
      }
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Internal server error'
      });
    }
  }

  async getUserByEmail(req: Request, res: Response): Promise<void> {
    try {
      const { email } = req.params;

      if (!email) {
        res.status(400).json({
          success: false,
          error: 'Email is required'
        });
        return;
      }

      const request: GetUserByEmailRequest = { email };
      const response = await this.getUserByEmailUseCase.execute(request);

      if (response.success) {
        res.status(200).json({
          success: true,
          user: {
            id: response.user!.id,
            email: response.user!.email,
            name: response.user!.name,
            createdAt: response.user!.createdAt
          }
        });
      } else {
        res.status(404).json({
          success: false,
          error: response.error
        });
      }
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Internal server error'
      });
    }
  }

  async deleteUser(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      if (!id) {
        res.status(400).json({
          success: false,
          error: 'User ID is required'
        });
        return;
      }

      const request: DeleteUserRequest = { id };
      const response = await this.deleteUserUseCase.execute(request);

      if (response.success) {
        res.status(200).json({
          success: true,
          message: 'User deleted successfully'
        });
      } else {
        res.status(404).json({
          success: false,
          error: response.error
        });
      }
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Internal server error'
      });
    }
  }

  async login(req: Request, res: Response): Promise<void> {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        res.status(400).json({
          success: false,
          error: 'Email and password are required'
        });
        return;
      }

      const request: LoginUserRequest = { email, password };
      const response = await this.loginUserUseCase.execute(request);

      if (response.success) {
        res.status(200).json({
          success: true,
          token: response.token,
          user: {
            id: response.user!.id,
            email: response.user!.email,
            name: response.user!.name,
            createdAt: response.user!.createdAt
          }
        });
      } else {
        res.status(401).json({
          success: false,
          error: response.error
        });
      }
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Internal server error'
      });
    }
  }
}
