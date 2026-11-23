import productModel from "../models/product.model.js";
import { uploadFile } from "../services/storage.service.js";

export async function createProductController(req,res){
    
   const fileUrls = []

   for(let i = 0 ; i< req.files.length ; i++){
    const response = await uploadFile({
        buffer:req.files[i].buffer,
        fileName:req.files[i].originalname
    })
console.log(response)
       fileUrls.push(response.url)
   }

   console.log(fileUrls)

   const product = await productModel.create({
    title:req.body.title,
    description:req.body.description,
    price:{
        amount:req.body.price.amount,
        currency:req.body.price.currency
    },
    sizes:req.body.sizes,
    images:fileUrls,
    seller:req.user.userId
   })

  res.status(201).json({
    message:"user created successfully",
    data:{
        product
    }
  })
}

export async function getProducts(req,res){
    const products = await productModel.find();

    res.status(200).json({
        message:"products fetched successfully",
        data:products
    })
}