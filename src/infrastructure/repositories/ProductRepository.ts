import { Repository } from 'typeorm';
import { AppDataSource } from '../../config/ormconfig';
import { Product } from '../../domain/entities/Product';
import { IProductRepository } from '../../domain/repositories/IProductRepository';

export default class ProductRepository implements IProductRepository {
  private repository: Repository<Product>;

  constructor() {
    this.repository = AppDataSource.getRepository(Product);
  }

  async create(productData: Partial<Product>): Promise<Product> {
    const product = this.repository.create(productData);
    return await this.repository.save(product);
  }

  async findById(id: string): Promise<Product | null> {
    return await this.repository.findOne({ where: { id } });
  }

  async findAll(page: number = 1, limit: number = 10): Promise<{ products: Product[]; total: number }> {
    const [products, total] = await this.repository.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' }
    });

    return { products, total };
  }

  async findByCategory(category: string): Promise<Product[]> {
    return await this.repository.find({
      where: { category },
      order: { createdAt: 'DESC' }
    });
  }

  async update(id: string, productData: Partial<Product>): Promise<Product | null> {
    await this.repository.update(id, productData);
    return await this.findById(id);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.delete(id);
    return result.affected ? result.affected > 0 : false;
  }
}