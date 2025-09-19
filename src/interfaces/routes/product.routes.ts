import { Router } from 'express';
import { ProductController } from '../controllers/ProductController';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();
const productController = new ProductController();

// Public routes
router.get('/', productController.getAll.bind(productController));
router.get('/search', productController.search.bind(productController));
router.get('/category/:category', productController.getByCategory.bind(productController));
router.get('/:id', productController.getById.bind(productController));

// Protected routes (require authentication)
router.post('/', authMiddleware, productController.create.bind(productController));
router.put('/:id', authMiddleware, productController.update.bind(productController));
router.delete('/:id', authMiddleware, productController.delete.bind(productController));

export default router;