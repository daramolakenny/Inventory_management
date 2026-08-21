import mongoose from "mongoose";

// 1st table
const userCollectionsSchema = new mongoose.Schema({
    username : {type : String, required : [true, "Username is required" ]},
    email : {type : String, required : [true, "Email is required" ], unique : true, lowercase : true},
    password : {type : String, required : [true, "Password is required" ],
        minilength : [6, "Password must be at least 6 characters long"]},
    role : {type : String, enum : ["admin", "manager", "user"], default : "user"}
}, { timestamps : true });

export const UserModel = mongoose.model("UserModel", userCollectionsSchema);