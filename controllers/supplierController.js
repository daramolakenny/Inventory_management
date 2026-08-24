import SupplierModel from "../models/supplier.js";
    
    // getSuppliers
export const getSuppliers = async (req, res) => {
    try {
        const Supplier = await SupplierModel.find();
        return res.status(200).json({
            success: true,
            message: "Supplier fetched successfully.",
            data: Supplier
        });

    } catch (error) {
        console.log("Error fetching Supplier details: ->", error);
        return res.status(500).json({
            success: true,
            message: "Oops! something went wrong, please try again."
        });
    }
};

    // getSingleSupplier
export const getSingleSupplier = async (req, res) => {
    try {
        const { id } = req.params;

        const singleSupplier = await SupplierModel.findById(id);
        if(!singleSupplier){
            return res.status(404).json({
                success: false,
                message: "Supplier not found."
            });
        }
        return res.status(200).json({
            success: true,
            message: "Successful.",
            data: singleSupplier
        });
    } catch (error) {
        console.log("Error fetching supplier", error);
        return res.status(500).json({
            success: false,
            message: "Something happened, unsuccessfull fetching of supplier details."
        })
    }
}
    
    // createSuppliers
export const createSuppliers = async (req, res) => {
    try{
        const {companyName, email, phone, address} = req.body;
        const newSupplier = new SupplierModel(req.body);

        await newSupplier.save();
        return res.status(201).json({
            success: true,
            message: "Supplier created successfully.",
            data: newSupplier
        })
    }catch (error) {
        console.log("Error creating supplier:", error);
        return res.status(500).json({ 
            message: error.message 
        });
    }
};

    // updateSuppliers  
export const updatedSuppliers = async (req, res) => {
    try {
        const { id } = req.params;
        const {companyName, email, phone, address} = req.body;

        const updatedSupplier = await SupplierModel.findByIdAndUpdate(
            id,
            req.body,
            {new : true }
        );
        if(!updatedSupplier){
            return res.status(500).json({ message: "Supplier not found."});
        }
        
        return res.status(201).json({success: true, message: "Supplier details updated successfully."});
    } catch (error) {
        console.log("Error updating the supplier data: ->", error);
        return res.status(500).json({
            success: false,
            message: "Oops! something went wrong, please try again."
        });
    }
};
    
    // deleteSuppliers
export const deletedSuppliers = async (req, res) => {
    try { 
        const { id } = req.params;

        const deleteSupplier = await SupplierModel.deleteOne({_id: id});
        if(!deleteSupplier){
            return res.status(404).json({
                success: false,
                message: "Supplier not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Supplier deleted successfully.",
            data: deleteSupplier
        });    

    } catch (error) {
       console.log("");
       return res.status(404).json({
        success: false,
        message: "Something went wrong, please try again."
       });
    }
    
};