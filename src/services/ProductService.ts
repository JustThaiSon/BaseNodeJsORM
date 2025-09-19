import { IProductRepository } from '../domain/repositories/IProductRepository';
import ProductRepository from '../infrastructure/repositories/ProductRepository';
import { CreateProductDTO, UpdateProductDTO } from '../domain/dtos/ProductDTO';
import { Product } from '../domain/entities/Product';

export class ProductService {
  private productRepository: IProductRepository;

  constructor() {
    this.productRepository = new ProductRepository();
  }

  // Create Product
  async createProduct(productData: CreateProductDTO): Promise<Product> {
    return await this.productRepository.create(productData);
  }

  // Get Product by ID
  async getProductById(id: string): Promise<Product> {
    const product = await this.productRepository.findById(id);
    if (!product) {
      throw new Error('Product not found');
    }
    return product;
  }

  // Get All Products with Pagination
  async getAllProducts(page: number = 1, limit: number = 10): Promise<{
    products: Product[];
    total: number;
    currentPage: number;
    totalPages: number;
  }> {
    const { products, total } = await this.productRepository.findAll(page, limit);
    const totalPages = Math.ceil(total / limit);

    return {
      products,
      total,
      currentPage: page,
      totalPages
    };
  }

  // Get Products by Category
  async getProductsByCategory(category: string): Promise<Product[]> {
    return await this.productRepository.findByCategory(category);
  }

  // Update Product
  async updateProduct(id: string, productData: UpdateProductDTO): Promise<Product> {
    const existingProduct = await this.productRepository.findById(id);
    if (!existingProduct) {
      throw new Error('Product not found');
    }

    const updatedProduct = await this.productRepository.update(id, productData);
    if (!updatedProduct) {
      throw new Error('Failed to update product');
    }

    return updatedProduct;
  }

  // Delete Product
  async deleteProduct(id: string): Promise<void> {
    const product = await this.productRepository.findById(id);
    if (!product) {
      throw new Error('Product not found');
    }

    const deleted = await this.productRepository.delete(id);
    if (!deleted) {
      throw new Error('Failed to delete product');
    }
  }

  // Search Products (bonus method)
  async searchProducts(searchTerm: string): Promise<Product[]> {
    // This would require implementing search in repository
    // For now, let's get all and filter (not efficient for large datasets)
    const { products } = await this.productRepository.findAll(1, 1000);
    return products.filter(product => 
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  // Toggle Product Status (bonus method)
  async toggleProductStatus(id: string): Promise<Product> {
    const product = await this.getProductById(id);
    return await this.updateProduct(id, { isActive: !product.isActive });
  }

  // Update Stock (bonus method)
  async updateStock(id: string, quantity: number, operation: 'add' | 'subtract' = 'add'): Promise<Product> {
    const product = await this.getProductById(id);
    const newStock = operation === 'add' 
      ? product.stock + quantity 
      : Math.max(0, product.stock - quantity);
    
    return await this.updateProduct(id, { stock: newStock });
  }
}

export default ProductService;