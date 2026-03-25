import { Router } from "express"
import { ProductController } from "./product.controller";
import { ProductRespositoryImpl } from "../../infrastructure/repositories/product.repository.impl";
import { ProductDataSourceImpl } from "../../infrastructure/datasources/product.datasource";
import { FindProductByIdUseCaseImpl } from "../../infrastructure/uses-cases/products/find-product-by-id.use-cases";
import { CreateProductUseCaseImpl } from "../../infrastructure/uses-cases/products/create-product.use-case";
import { DeleteProductUseCaseImpl } from "../../infrastructure/uses-cases/products/delete-product.use-cases";
import { UpdateProductUseCaseImpl } from "../../infrastructure/uses-cases/products/update-product.use-case";
import { FindAllProductsUseCaseImpl } from "../../infrastructure/uses-cases/products/find-all-products.use-cases";

export class ProductsRoutes {
  static get routes() {
    const router = Router();

    const productDataSourceImpl = new ProductDataSourceImpl();

    const productRepostoryImpl = new ProductRespositoryImpl(productDataSourceImpl);

    const findAllProductUseCaseImpl = new FindAllProductsUseCaseImpl(productRepostoryImpl);
    const findProductByIdUseCaseImpl = new FindProductByIdUseCaseImpl(productRepostoryImpl);
    const createProductUseCaseImpl = new CreateProductUseCaseImpl(productRepostoryImpl);
    const updateProductUseCaseImpl = new UpdateProductUseCaseImpl(productRepostoryImpl);
    const deleteProductUseCaseImpl = new DeleteProductUseCaseImpl(productRepostoryImpl);

    const productController = new ProductController(
      findAllProductUseCaseImpl,
      findProductByIdUseCaseImpl,
      createProductUseCaseImpl,
      updateProductUseCaseImpl,
      deleteProductUseCaseImpl,
    );

    router.get('/', productController.getProducts);

    router.get('/:id', productController.getProductById);

    router.post('/', productController.createProduct);

    router.put('/:id', productController.updateProduct);

    router.delete('/:id', productController.deleteProduct);
    
    
    return router;
  }
}