import { CreateProductDto } from "../../../domain/dtos/create-product.dto";
import { ProductEntity } from "../../../domain/entities/product.entity";
import { ProductRepository } from "../../../domain/repositories/product.repository";
import { HttpError } from "../../../shared/errors/http-error";

export interface UpdateProductUseCase {
  execute(id: number, dto: CreateProductDto): Promise<ProductEntity>
}

export class UpdateProductUseCaseImpl implements UpdateProductUseCase {
  constructor(
    private readonly productRepository: ProductRepository,
  ) {}
  async execute(id:number, dto: CreateProductDto): Promise<ProductEntity> {
    try {
      const product = await this.productRepository.updateById(id, dto);
      if(!product){
        throw new HttpError(404, 'Product not found');
      }
      return product;
      
    } catch (error) {
      throw error;
    }
  }

}