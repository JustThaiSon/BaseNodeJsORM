import { Product } from '../entities/Product';

export interface IProductRepository {
  create(product: Partial<Product>): Promise<Product>;
  findById(id: string): Promise<Product | null>;
  findAll(page?: number, limit?: number): Promise<{ products: Product[]; total: number }>;
  findByCategory(category: string): Promise<Product[]>;
  update(id: string, product: Partial<Product>): Promise<Product | null>;
  delete(id: string): Promise<boolean>;
}