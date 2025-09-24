// InversifyJS Types and Symbols
export const TYPES = {
  UserRepository: Symbol.for('UserRepository'),
  CreateUserUseCase: Symbol.for('CreateUserUseCase'),
  GetUserUseCase: Symbol.for('GetUserUseCase'),
  GetAllUsersUseCase: Symbol.for('GetAllUsersUseCase'),
  GetUserByEmailUseCase: Symbol.for('GetUserByEmailUseCase'),
  DeleteUserUseCase: Symbol.for('DeleteUserUseCase'),
  LoginUserUseCase: Symbol.for('LoginUserUseCase'),
  UserController: Symbol.for('UserController')
} as const;
