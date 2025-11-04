import express from 'express'
const router = express.Router();
import { getProducts, getProduct, createProduct, updateProduct, deleteProduct } from "../controllers/product.controller.js";



// For getting all the products on screen
router.get('/', getProducts);


// For Getting API via id for selecting one specific Product
router.get("/:id", getProduct);


// Just allowing to post the product, that's it nothing else
// CREATE
router.post("/", createProduct);


// UPDATE
router.put("/:id", updateProduct);


// DELETE
router.delete("/:id", deleteProduct);

export default router;
