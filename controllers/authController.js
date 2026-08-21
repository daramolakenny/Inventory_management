import { UserModel } from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const registerUser = async (req, res) => {
    try {
        const { username, email, password, role } = req.body;

        if(!username || !email || !password){
            return res.status(400).json({
                success : false,
                message : "Please provide all required fields."
            })
        }

        const existUser = await UserModel.findOne({ email });
        if(existUser){
            return res.status(409).json({
                success : false,
                message : "user already exist."
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new UserModel({
            username,
            email,
            password : hashedPassword,
            role : role || "user"
        });

        await newUser.save();
        
        return res.status(201).json({
            success : true,
            message : "Register successfully!",
            data : {
                userId : newUser._id,
                username : newUser.username,
                email : newUser.email,
                role : newUser.role
            }
        })

    } catch (error) {
        console.log(error, "error registering new user, pls try again.");
        return res.status(500).json({
            success : false,
            message : "Error registering new user, pls try again."
        })
    }
};

export const loginUser = async (req, res) => {
try {
    const { email, password } = req.body;

    if(!email || !password){
        return res.status(400).json({
            success : false,
            message : "Email and password are required."
        })
    };

    const user = await UserModel.findOne({ email });
    if(!user){
        return res.status(400).json({
            success : false,
            message : "Invalid email or password"
        })
    }

    const matchPassword = await bcrypt.compare(password, user.password);
    if(!matchPassword){
        return res.status(400).json({
            success : false,
            message : "Invalid email or password"
        });
    }
    
    const accessToken = jwt.sign({
        userId : user._id,
        username : user.username,
        role : user.role
    }, process.env.JWT_SECRET_KEY, {
        expiresIn : "10m"
    });

    return res.status(200).json({
        success : true,
        message : "Login successful!",
        data : {
            accessToken,
            user : {
                userId : user._id,
                username : user.username,
                email : user.email,
                role : user.role
            }
        }
    });

} catch (error) {
    console.log("Error logging user:", error);
    return res.status(500).json({
        success :  false,
        message : "Logging unsuccessfull. Please try again later."
    });
}};

export const forgotPassword = async (req, res) => {
    console.log("password resetting");
    try {
        const { email } = req.body;
        const resetPassword = await UserModel.findOne({ email });
    } catch (error) {
        console.log("Error trying to perform forgot password.", error);
        return res.status(500).json({
            success: false,
            message: "Something happened, please try again."
        });
    }
}