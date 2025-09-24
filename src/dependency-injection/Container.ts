// Dependency Injection Container using InversifyJS
import 'reflect-metadata';
import { Container as InversifyContainer } from 'inversify';
import { UserRepository } from '../interfaces/UserRepository';
import { CreateUserUseCase } from '../use-cases/CreateUser';
import { GetUserUseCase } from '../use-cases/GetUser';
import { GetAllUsersUseCase } from '../use-cases/GetAllUsers';
import { GetUserByEmailUseCase } from '../use-cases/GetUserByEmail';
import { DeleteUserUseCase } from '../use-cases/DeleteUser';
import { UserController } from '../frameworks/web/UserController';
import { InMemoryUserRepository } from '../frameworks/database/InMemoryUserRepository';
import { LoginUser } from '../use-cases/LoginUser';
import { TYPES } from '../types';

export class Container {
  private static instance: Container;
  private container: InversifyContainer;

  private constructor() {
    this.container = new InversifyContainer();
    this.configureBindings();
  }

  public static getInstance(): Container {
    if (!Container.instance) {
      Container.instance = new Container();
    }
    return Container.instance;
  }

  private configureBindings(): void {
    // Bind Repository as Singleton
    this.container.bind<UserRepository>(TYPES.UserRepository).to(InMemoryUserRepository).inSingletonScope();

    // Bind Use Cases
    this.container.bind<CreateUserUseCase>(TYPES.CreateUserUseCase).to(CreateUserUseCase);
    this.container.bind<GetUserUseCase>(TYPES.GetUserUseCase).to(GetUserUseCase);
    this.container.bind<GetAllUsersUseCase>(TYPES.GetAllUsersUseCase).to(GetAllUsersUseCase);
    this.container.bind<GetUserByEmailUseCase>(TYPES.GetUserByEmailUseCase).to(GetUserByEmailUseCase);
    this.container.bind<DeleteUserUseCase>(TYPES.DeleteUserUseCase).to(DeleteUserUseCase);
    this.container.bind<LoginUser>(TYPES.LoginUserUseCase).to(LoginUser);

    // Bind Controller
    this.container.bind<UserController>(TYPES.UserController).to(UserController);
  }

  // Chỉ expose những gì thực sự cần thiết cho application
  public getUserController(): UserController {
    return this.container.get<UserController>(TYPES.UserController);
  }

  // Các method này chỉ cần thiết cho testing hoặc advanced usage
  public getUserRepository(): UserRepository {
    return this.container.get<UserRepository>(TYPES.UserRepository);
  }

  public getCreateUserUseCase(): CreateUserUseCase {
    return this.container.get<CreateUserUseCase>(TYPES.CreateUserUseCase);
  }

  public getGetUserUseCase(): GetUserUseCase {
    return this.container.get<GetUserUseCase>(TYPES.GetUserUseCase);
  }

  // Expose container để có thể sử dụng trong testing
  public getContainer(): InversifyContainer {
    return this.container;
  }
}
