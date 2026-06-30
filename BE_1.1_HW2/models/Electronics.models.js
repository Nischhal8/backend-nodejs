import mongoose from "mongoose";

const ElectronicsSchema = new mongoose.Schema({
   name:{
    type:String,
    required:true,
   },
   brand:{ 
    type:String,
    required:true,
   },
    price:{
    type:Number,
    required:true,
   },
    category:{
    type:String,
    enum:["Mobile", "Laptop", "Tablet", "Headphones", "Camera", "Smartwatch", "other"],
    required:true,  
    },
    specifications:{
        type:Object,
    },
    stock:{
        type:Number,
        default:0,
    },
    ratings:{
        type:Number,
        min:0,
        max:5,
    },
    reviews:[
        {
            type:String,
        }
    ],
    offers:[
        {
            type:String,
        }
    ],
    discount:{
        type:Number,
        min:0,
        max:100,
    },
    productUrl:{
        type:String,
    },
    productImagesUrl:[{
        type:String,
    }],
    isInStock:{
        type:Boolean,
        default:true,
    },
},
{
    timestamps:true,
});

const Electronics = mongoose.model("Electronics", ElectronicsSchema);
export default Electronics;