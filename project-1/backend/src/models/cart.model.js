import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({
    products:[
        {
            product:{
                type:mongoose.Types.ObjectId,
                required:true,
            },
            quantity:{
                type:Number,
                default:1,
                min:1
            },
            size:{
                type:String,
                enum:["XS","S","M","L","XL","XXL","XXXL"],
            }
        }],
        user:{
            type:mongoose.Types.ObjectId,
            ref:"SnitchUser",
            required:true
        }
})

const cartModel = mongoose.model("carts",cartSchema)

export default cartModel