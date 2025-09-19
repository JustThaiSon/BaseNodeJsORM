import { IUserRepository } from "../../domain/repositories/IUserRepository";
import { RegisterDTO, AuthResponseDTO } from "../../domain/dtos/AuthDTO";
import { User } from "../../domain/entities/User";
import { generateToken } from "../../utils/jwt";
import { hashPassword } from "../../utils/hash";

export class RegisterUseCase {
  constructor(private userRepository: IUserRepository) {}

  async execute(registerData: RegisterDTO): Promise<AuthResponseDTO> {
    const { email, password, firstName, lastName } = registerData;

    // Check if user already exists
    const existingUser = await this.userRepository.findByEmail(email);
    if (existingUser) {
      throw new Error("User already exists with this email");
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create user entity
    const user = new User(email, hashedPassword, firstName, lastName);

    // Save user
    const savedUser = await this.userRepository.create(user);

    // Generate token
    const token = generateToken({ userId: savedUser.id, email: savedUser.email });

    // Return response
    return new AuthResponseDTO(savedUser, token);
  }
}