import mongoose from "mongoose";

// 4th table
const transactionItemsSchema = new mongoose.Schema({
    product : {type : mongoose.Schema.Types.ObjectId, ref : "ProductsModel", required : true},
    quantity : {type : Number, required : true, min : 1},
    price : {type : Number, required : true, min : 0}
});

const transactionsSchema = new mongoose.Schema({
    type : {type : String, enum : ["purchase", "sale"], required : true},
    items : [transactionItemsSchema],
    supplier : {type : mongoose.Schema.Types.ObjectId, ref : "SuppliersModel", required : true},
    customerName : {type : String},
    totalAmount : {type : Number, required : true },
    paymentStatus : {type : String, enum : ["pending", "paid", "failed"], default : "pending"},
    createdBy : {type : mongoose.Schema.Types.ObjectId, ref : "userCollectionsSchema", required : true}
}, { timestamps : true });

export const TransactionsModel = mongoose.model("TransactionsModel", transactionsSchema);