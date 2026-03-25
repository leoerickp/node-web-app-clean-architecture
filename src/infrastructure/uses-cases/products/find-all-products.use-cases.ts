import { ProductEntity } from "../../../domain/entities/product.entity";
import { ProductRepository } from "../../../domain/repositories/product.repository";

export interface FindAllProductsUseCase {
  execute(): Promise<ProductEntity[]>
}

export class FindAllProductsUseCaseImpl implements FindAllProductsUseCase {
  constructor(
    private readonly productRepository: ProductRepository,
  ) {}
  async execute(): Promise<ProductEntity[]> {
    return await this.productRepository.findAll();
  }

}