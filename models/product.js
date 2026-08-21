import mongoose from "mongoose";

// 3rd table
const productsSchema = new mongoose.Schema({
    name : {type : String, required : true},
    sku : {type : String, required : true, unique : true},
    category : {type : String, required : true},
    barcode : {type : String, unique : true, sparse : true},
    brand : {type : String},
    purchase : {type : Number, required : true, min : 0},
    sellingPrice : {type : Number, required : true, min : 0},
    quantity : {type : Number, default : 0, min : 0},
    supplier : {type : mongoose.Schema.Types.ObjectId, ref : "SuppliersModel"},
    image : {type : String}

}, { timestamps : true });

export const ProductsModel = mongoose.model("ProductsModel", productsSchema);