import { UserModel } from "../models/user.js";

export const getAllUsers = async (req, res) => {
    console.log("Fetching all sers");
    try {
        const Users = await UserModel.find().select("-password");
        if(!Users) {
            return res.status(404).json({
                success: false,
                message: "Error fetching Users."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Successful",
            data: Users
        })
    } catch (error) {
        console.log("Error fetching Users", error);
        return res.status(500).json({
            success: false,
            message: "Oops! something went wrong."
        })
    }
};

export const getSingleUsers = async (req, res) => {
    try {
        const { id } = req.params;

        const oneUser = await UserModel.findOne({_id:id});
        if(!oneUser){
            return res.status(404).json({
                success: false,
                message: "Failed to fetch user."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Fetch single user successfully"
        });

    } catch (error) {
        console.log("Error fetching Users", error);
        return res.status(500).json({
            success: false,
            message: "Oops! something went wrong."
        })
    }
}

export const updatedUser = async (req, res) => {
    console.log("updating single user data");
    try {
        const { id } = req.params;

        const updateUserData = await UserModel.findByIdAndUpdate({_id:id});
        if(!updateUserData){
            return res.status(404).json({
                success: false,
                message: "Failed to update user data."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Update user data successfully"
        });
    } catch (error) {
        console.log("Error updating User data", error);
        return res.status(500).json({
            success: false,
            message: "Oops! something went wrong."
        })
    }
}

export const deleteUser = async (req, res) => {
    console.log("deleting a user");
    try {
        const { id } = req.params;

        const deletedUser = await UserModel.findByIdAndDelete( id );
        if(!deleteUser){
            return res.status(404).json({
                success: false,
                message: "User not found, Please try again."
            });

            return res.status(200).json({
                success: true,
                message: "User deleted successfully.",
                data: deleteUser
            });
        }
    } catch (error) {
         console.log("Error deleting a User", error);
        return res.status(500).json({
            success: false,
            message: "Oops! something went wrong."
        });
    }

}