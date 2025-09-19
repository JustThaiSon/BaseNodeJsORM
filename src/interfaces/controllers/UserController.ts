import { Request, Response, NextFunction } from "express";
import { GetProfileUseCase } from "../../usecases/user/GetProfileUseCase";
import { UserRepository } from "../../infrastructure/repositories/UserRepository";

export class UserController {
  private getProfileUseCase: GetProfileUseCase;

  constructor() {
    const userRepository = new UserRepository();
    this.getProfileUseCase = new GetProfileUseCase(userRepository);
  }

  /**
   * @swagger
   * /api/user/profile:
   *   get:
   *     tags: [User]
   *     summary: Get user profile
   *     description: Get current user profile information
   *     security:
   *       - bearerAuth: []
   *     responses:
   *       200:
   *         description: Profile retrieved successfully
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/UserProfileResponse'
   *       401:
   *         description: Unauthorized
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   *       404:
   *         description: User not found
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   */
  getProfile = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = req.user?.userId;

      if (!userId) {
        res.status(401).json({
          success: false,
          message: "Unauthorized"
        });
        return;
      }

      // Execute use case
      const result = await this.getProfileUseCase.execute(userId);

      res.status(200).json({
        success: true,
        message: "Profile retrieved successfully",
        data: result
      });
    } catch (error) {
      next(error);
    }
  };
}