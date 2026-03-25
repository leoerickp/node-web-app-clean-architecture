import { ProductDataSource } from "../../domain/datasources/product.datasource";
import { CreateProductDto } from "../../domain/dtos/create-product.dto";
import { ProductEntity } from "../../domain/entities/product.entity";
import { ProductRepository } from "../../domain/repositories/product.repository";

export class ProductRespositoryImpl implements ProductRepository{
  constructor (
    private readonly productDataSource: ProductDataSource,
  ){}

  async findAll(): Promise<ProductEntity[]> {
    return await this.productDataSource.findAll();
  }

  async findOne(id: number): Promise<ProductEntity | undefined> {
    return await this.productDataSource.findOne(id);
  }

  async create(dto: CreateProductDto): Promise<ProductEntity | undefined>{
    return await this.productDataSource.create(dto);
  };

  async updateById(id: number, dto: CreateProductDto): Promise<ProductEntity | undefined>{
    return await this.productDataSource.updateById(id, dto);
  };
  
  async deleteById(id: number): Promise<ProductEntity | undefined>{
    return await this.productDataSource.deleteById(id);
  };

}