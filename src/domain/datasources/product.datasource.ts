import { CreateProductDto } from "../dtos/create-product.dto";
import { ProductEntity } from "../entities/product.entity";

export abstract class ProductDataSource {
  abstract findAll(): Promise<ProductEntity[]>;
  abstract findOne(id: number): Promise<ProductEntity | undefined>;
  abstract create(dto: CreateProductDto): Promise<ProductEntity | undefined>;
  abstract updateById(id: number, dto: CreateProductDto): Promise<ProductEntity | undefined>;
  abstract deleteById(id: number): Promise<ProductEntity | undefined>;
}