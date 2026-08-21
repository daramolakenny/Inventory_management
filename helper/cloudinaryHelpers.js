import cloudinary from 'cloudinary';

export const uploadToCloudinary = async(filePath) => {
    try {
        const result = await cloudinary.Uploader.upload(filePath);    

        return {
            url : result.secure.url,
            publicId : result.public_id
        }
    
    } catch (e){
        console.log("Error uploading to Cloudinary:", e);
        return res.status(500).json({
            success: false,
            message: "Error uploading to Cloudinary"
        });
    }
}

