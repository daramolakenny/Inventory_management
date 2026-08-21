import uploadImageModel from "../models/upload-image-model.js";

const uploadImage = async(req, res)=> {
    try {
        // check if file is missing
        if(!req.file){
            return res.status(400).json({
                success: false,
                message: "No file uploaded."
            });
        }

        // upload to cloudinary
        const {url, publicId} = await uploadToCloudinary(req.file.path);

        // store the image url $ publicId with uploaded user id
        const newlyUploadedImage = new uploadImageModel({
            url,
            publicId,
            uploadedBy: req.user.id
        });

        await newlyUploadedImage.save();

        return res.status(201).json({
            success: true,
            message: "Image uploaded successfully!",
            image: newlyUploadedImage
        });

    } catch (e){
        console.log("Error uploading image:", e);
        return res.status(500).json({
            success: false,
            message: `Something went wrong while uploading the image: ${e.message}`
        })
    }
}

export default uploadImage;