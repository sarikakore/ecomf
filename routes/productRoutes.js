const express=require("express")
const productModel=require("../models/productModel")
const slugify=require("slugify")
const formidable=require("express-formidable")
const { requireSignIn, isAdmin } = require("../middleware/authMiddleware")
const { createProductController, getAllProductsController, getSingleProductController, getProductPhotoController, deleteProductController, updateProductController, filterProductsController, searchProductController } = require("../controllers/productControllers")
const router=express.Router()

router.post("/create-product",requireSignIn,isAdmin,formidable(),createProductController)
router.get("/all-products",getAllProductsController)
router.get("/single-product/:slug",getSingleProductController)
router.get("/product-photo/:pid",getProductPhotoController)
router.delete("/delete-product/:pid",requireSignIn,isAdmin,deleteProductController)
router.put("/update-product/:pid",requireSignIn,isAdmin,formidable(),updateProductController)
router.post("/filter-product",filterProductsController)
router.get("/search-product/:key",searchProductController)

module.exports=router