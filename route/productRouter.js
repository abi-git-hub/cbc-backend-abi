import express from 'express';
import Product from '../models/product.js';
import { deleteProduct, getProduct, saveProduct } from '../controllers/productController.js';

const productRouter = express.Router()

productRouter.get("/", getProduct)
productRouter.post("/", saveProduct)
productRouter.delete("/:productId", deleteProduct)

export default productRouter;