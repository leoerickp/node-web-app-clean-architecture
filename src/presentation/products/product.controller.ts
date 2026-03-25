import { Request, Response } from "express";
import { ProductEntity } from "../../domain/entities/product.entity";
import { FindProductByIdUseCase } from "../../infrastructure/uses-cases/products/find-product-by-id.use-cases";
import { CreateProductDto } from "../../domain/dtos/create-product.dto";
import { CreateProductUseCase } from "../../infrastructure/uses-cases/products/create-product.use-case";
import { DeleteProductUseCase } from "../../infrastructure/uses-cases/products/delete-product.use-cases";
import { UpdateProductUseCase } from "../../infrastructure/uses-cases/products/update-product.use-case";
import { FindAllProductsUseCase } from "../../infrastructure/uses-cases/products/find-all-products.use-cases";
import { HttpError } from "../../shared/errors/http-error";

export class ProductController {
  constructor(
    private readonly findAllProductUseCase: FindAllProductsUseCase,
    private readonly findProductByIdUseCase: FindProductByIdUseCase,
    private readonly createProductUseCase: CreateProductUseCase,
    private readonly updateProductUseCase: UpdateProductUseCase,
    private readonly deleteProductUseCase: DeleteProductUseCase,
  ){}

  public getProducts = async (req: Request, res: Response) => {
    try {
      const products = await this.findAllProductUseCase.execute();
      return res.json(products);
    } catch (error) {
      return this.handleError(res, error);
    }    
  }

  public getProductById = async (req: Request, res: Response) => {
    //try {
      const {id} = req.params;
      const parsedId = this.parseId(String(id));
      
      const product = await this.findProductByIdUseCase.execute(parsedId);
    
      return res.json(product);
        
    /* } catch (error) {
      return this.handleError(res, error);
    } */
  }

  public createProduct = async (req: Request, res: Response) => {
    //try {
      const [error, createProductDto] = CreateProductDto.create(req.body);
    
      if(error) throw new HttpError(400, error);
            
      const product = await this.createProductUseCase.execute(createProductDto!);

      return res.status(201).json(product);      
      
    /* } catch (error) {
      return this.handleError(res, error);
    } */
  }

  public updateProduct = async (req: Request, res: Response) => {
    try {
      const {id} = req.params;
      const parsedId = this.parseId(String(id));
      
  
      const [error, createProductDto] = CreateProductDto.create(req.body);      
      
      if(error) throw new HttpError(400, error);
  
      const product = await this.updateProductUseCase.execute(parsedId, createProductDto!);

      return res.json(product);        
    } catch (error) {
      return this.handleError(res, error);
    }
  }

  public deleteProduct = async (req: Request, res: Response) => {
    try {
      const {id} = req.params;
      const parsedId = this.parseId(String(id));

      const product = await this.deleteProductUseCase.execute(parsedId);

      return res.json(product);
        
    } catch (error) {
      return this.handleError(res, error);
    }
  }

  private handleError(res: Response, error: unknown) {
    if (error instanceof HttpError) {
      return res.status(error.status).json({ error: error.message });
    }

    return res.status(500).json({ error: "Internal server error" });
  }

  private parseId(id: string): number {
    const parsed = Number(id);
    if (isNaN(parsed)) {
      throw new HttpError(400, "Invalid ID");
    }
    return parsed;
  }
}