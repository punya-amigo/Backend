import {Router} from "express";
import {addToCartValidator} from "../validator/cart.validator.js"
import {authenticate} from "../middlewares/auth.middleware.js"
import { addTocart,getCart } from "../controller/cart.controller.js";

const router = Router ();

router.post("/",authenticate ,addToCartValidator,addTocart)
router.get("/",authenticate,getCart)

export default router;