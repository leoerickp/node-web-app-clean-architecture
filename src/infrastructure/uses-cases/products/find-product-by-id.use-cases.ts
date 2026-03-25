import { ProductEntity } from "../../../domain/entities/product.entity";
import { ProductRepository } from "../../../domain/repositories/product.repository";
import { HttpError } from "../../../shared/errors/http-error";

export interface FindProductByIdUseCase {
  execute(id: number): Promise<ProductEntity>
}

export class FindProductByIdUseCaseImpl implements FindProductByIdUseCase {
  constructor(
    private readonly productRepository: ProductRepository,
  ) {}
  async execute(id: number): Promise<ProductEntity> {
    try {
      const product = await this.productRepository.findOne(id);
      if(!product){
        throw new HttpError(404, 'Product not found');
      }
      return product;
      
    } catch (error) {
      throw error;
    }
  }

}