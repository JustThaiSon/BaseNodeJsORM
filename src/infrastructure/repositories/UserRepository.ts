import { Repository } from "typeorm";
import { AppDataSource } from "../../config/ormconfig";
import { User } from "../../domain/entities/User";
import { IUserRepository } from "../../domain/repositories/IUserRepository";

export class UserRepository implements IUserRepository {
  private repository: Repository<User>;

  constructor() {
    this.repository = AppDataSource.getRepository(User);
  }

  async findById(id: string): Promise<User | null> {
    try {
      const user = await this.repository.findOne({ where: { id } });
      return user;
    } catch (error) {
      console.error("Error finding user by id:", error);
      throw new Error("Database error");
    }
  }

  async findByEmail(email: string): Promise<User | null> {
    try {
      const user = await this.repository.findOne({ where: { email } });
      return user;
    } catch (error) {
      console.error("Error finding user by email:", error);
      throw new Error("Database error");
    }
  }

  async create(user: User): Promise<User> {
    try {
      const savedUser = await this.repository.save(user);
      return savedUser;
    } catch (error) {
      console.error("Error creating user:", error);
      throw new Error("Database error");
    }
  }

  async update(id: string, userData: Partial<User>): Promise<User | null> {
    try {
      await this.repository.update(id, userData);
      const updatedUser = await this.repository.findOne({ where: { id } });
      return updatedUser;
    } catch (error) {
      console.error("Error updating user:", error);
      throw new Error("Database error");
    }
  }

  async delete(id: string): Promise<boolean> {
    try {
      const result = await this.repository.delete(id);
      return result.affected !== null && result.affected !== undefined && result.affected > 0;
    } catch (error) {
      console.error("Error deleting user:", error);
      throw new Error("Database error");
    }
  }

  async findAll(): Promise<User[]> {
    try {
      const users = await this.repository.find({
        select: ["id", "email", "firstName", "lastName", "isActive", "createdAt", "updatedAt"]
      });
      return users;
    } catch (error) {
      console.error("Error finding all users:", error);
      throw new Error("Database error");
    }
  }
}