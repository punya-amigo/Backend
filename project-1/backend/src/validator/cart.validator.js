import {body , validationResult} from "express-validator";

export const addToCartValidator = [
    body("productId")
    .exists().withMessage("productId is required").bail()
    .isString().withMessage("productId must be a string").bail()
    .trim()
    .isMongoId().withMessage("productId must be a valid MongoDB ObjectId").bail(),
    body("quantity")
    .exists().withMessage("quantity is required").bail()
    .isInt({min: 1}).withMessage("quantity must be a positive integer").bail(),
    body("size")
    .exists().withMessage("size is required").bail()
    .isString().withMessage("size must be a string").bail()
    .trim()
    .isIn(["XS","S","M","L","XL","XXL","XXXL"]).withMessage("size must be one of the following: XS, S, M, L, XL, XXL, XXXL").bail(),
    (req,res,next)=>{
        const errors = validationResult(req)
        if(!errors.isEmpty()){
            return res.status(400).json({
                message:"invalid request",
                errors: errors.array()
            })
        }
        next()
    }
]