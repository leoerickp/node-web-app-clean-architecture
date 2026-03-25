import { ProductDataSource } from "../../domain/datasources/product.datasource";
import { CreateProductDto } from "../../domain/dtos/create-product.dto";
import { ProductEntity } from '../../domain/entities/product.entity';
import { FileSystem } from "../../shared/file-system/file-system";


const initialProducts: ProductEntity[]  = [
  { id: 1, name: "Laptop Pro", category: "Electronics", price: 1200 },
  { id: 2, name: "Wireless Mouse", category: "Electronics", price: 40 },
  { id: 3, name: "Office Chair", category: "Furniture", price: 150 },
  { id: 4, name: "Desk Lamp", category: "Furniture", price: 60 },
  { id: 5, name: "Keyboard", category: "Electronics", price: 80 }
];

export class ProductDataSourceImpl implements ProductDataSource {
  private products: ProductEntity[] = [];
  private path: string = 'data/products.json';

  constructor(){
    this.init();
  }
  
  private async init(){
    try {
      FileSystem.createFolder(this.path);
      this.products = await FileSystem.readJSON<ProductEntity[]>(this.path);
      
    } catch (error) {
      this.products = initialProducts;
      await FileSystem.writeJSON(this.path, this.products);      
    }
  }

  async findAll(): Promise<ProductEntity[]> {
    return new Promise((res) => res(this.products));
  };

  async findOne(id: number): Promise<ProductEntity | undefined> {
    return new Promise((res) => {
      const product = this.products.find(product => product.id === id);
      res(product);      
    });
  };  

  async create(dto: CreateProductDto): Promise<ProductEntity | undefined>{
    const {name, price, category} = dto;
    const newProduct: ProductEntity = {
      id: this.generateId(),
      name: name,
      price: +price,
      category: category,
    };
    this.products.push(newProduct);
    await FileSystem.writeJSON(this.path, this.products);
    return newProduct;    
  };
  
  async updateById(id: number, dto: CreateProductDto): Promise<ProductEntity | undefined>{
    const {name, price, category} = dto;
    let product = await this.findOne(id);
    if(product){
      const updatedProduct: ProductEntity = {
        id: product.id,
        name: name,
        price: +price,
        category: category,
      };
      this.products = this.products.map(p=> p.id === id ? updatedProduct : p);
      await FileSystem.writeJSON(this.path, this.products);
      return updatedProduct;
    }
    return undefined;    
  };
  
  async deleteById(id: number): Promise<ProductEntity | undefined> {
    const product = await this.findOne(id);
    if(product){
      this.products = this.products.filter(product => product.id !== id);
      await FileSystem.writeJSON(this.path, this.products);
      return product;
    }
    return undefined;    
  };

  private generateId(){
    return Math.max(...this.products.map(p=>p.id)) + 1;
  }
}