// Entities - Tầng trong cùng chứa business rules cốt lõi
export class User {
  constructor(
    public readonly id: string,
    public readonly email: string,
    public readonly name: string,
    public readonly passwordHash: string,
    public readonly createdAt: Date
  ) {}

  // Business rules cốt lõi
  public isValidEmail(): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(this.email);
  }

  public isNameValid(): boolean {
    return this.name.length >= 2 && this.name.length <= 50;
  }

  public isPasswordValid(): boolean {
    // Password phải có ít nhất 8 ký tự, có chữ và số
    // Note: passwordHash đã được hash, nên luôn return true
    // Validation thực tế được thực hiện ở use case trước khi hash
    return true;
  }

  public canBeCreated(): boolean {
    return this.isValidEmail() && this.isNameValid() && this.isPasswordValid();
  }
}

