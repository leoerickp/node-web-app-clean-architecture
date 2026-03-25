import { CreateProductDto } from "../../../domain/dtos/create-product.dto";
import { ProductEntity } from "../../../domain/entities/product.entity";
import { ProductRepository } from "../../../domain/repositories/product.repository";
import { HttpError } from "../../../shared/errors/http-error";

export interface CreateProductUseCase {
  execute(dto: CreateProductDto): Promise<ProductEntity>
}

export class CreateProductUseCaseImpl implements CreateProductUseCase {
  constructor(
    private readonly productRepository: ProductRepository,
  ) {}
  async execute(dto: CreateProductDto): Promise<ProductEntity> {
    try {
      const product = await this.productRepository.create(dto);
      if(!product){
        throw new HttpError(409,'Duplicated Product');
      }
      return product;
      
    } catch (error) {
      throw error;
    }
  }

}