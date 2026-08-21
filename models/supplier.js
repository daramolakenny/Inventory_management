import mongoose from "mongoose";

// 2nd table
const suppliersSchema = new mongoose.Schema({
    companyName : {type : String, required : true},
    email : {type : String},
    phone : {type : String, required : true},
    address : {type : String},
    notes : {type : String}
}, { timestamps : true });

const SupplierModel = mongoose.model("SupplierModel", suppliersSchema);

export default SupplierModel;