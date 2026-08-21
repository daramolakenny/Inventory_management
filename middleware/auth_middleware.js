import jwt from "jsonwebtoken";

const authMiddleware = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if(!authHeader){
            return res.status(401).json({
                success : false,
                message : "Access denied, no token provided."
            })
        }

        const parts = authHeader.split(" ");

        if (parts.length !== 2 || parts[0] !== "Bearer") {
            return res.status(401).json({
                success: false,
                message: "Invalid authorization format."
            });
        }
        
        const token = parts[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET_KEY
        );

        req.user = decoded;

        next();
    } catch (error) {
        console.log("");
        return res.status(404).json({
            success : false,
            message : "Not authorized."
        })
    }
}

export default authMiddleware;