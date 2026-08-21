
const adminMiddleware = async (req, res, next) => {

    if(req.user.role !== "admin"){
        return res.status(403).json({
            success : false,
            message : "Access denied! Admin access needed."
        })
    }

    next();
}

export default adminMiddleware;