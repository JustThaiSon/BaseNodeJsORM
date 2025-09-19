import { IUserRepository } from "../../domain/repositories/IUserRepository";
import { UserProfileDTO } from "../../domain/dtos/AuthDTO";

export class GetProfileUseCase {
  constructor(private userRepository: IUserRepository) {}

  async execute(userId: string): Promise<UserProfileDTO> {
    // Find user by id
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new Error("User not found");
    }

    // Check if user is active
    if (!user.isActive) {
      throw new Error("Account is deactivated");
    }

    // Return user profile
    return new UserProfileDTO(user);
  }
}