import { Router } from "express";
import { ProductsRoutes } from "./products/routes";

export class RoutesApp {
  static get routes() {
    const router = Router();

    router.use('/api/products', ProductsRoutes.routes);
    return router;
  }
}