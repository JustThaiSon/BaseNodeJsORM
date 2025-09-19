import { IUserRepository } from "../../domain/repositories/IUserRepository";
import { LoginDTO, AuthResponseDTO } from "../../domain/dtos/AuthDTO";
import { generateToken } from "../../utils/jwt";
import { comparePassword } from "../../utils/hash";

export class LoginUseCase {
  constructor(private userRepository: IUserRepository) {}

  async execute(loginData: LoginDTO): Promise<AuthResponseDTO> {
    const { email, password } = loginData;

    // Find user by email
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      throw new Error("Invalid credentials");
    }

    // Check if user is active
    if (!user.isActive) {
      throw new Error("Account is deactivated");
    }

    // Verify password
    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid) {
      throw new Error("Invalid credentials");
    }

    // Generate token
    const token = generateToken({ userId: user.id, email: user.email });

    // Return response
    return new AuthResponseDTO(user, token);
  }
}