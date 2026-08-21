

const managerMiddleware = async (req, resizeBy, next) => {
    if(req.user.role !== "manager"){
        return resizeBy.status(403).json({
            success: false,
            message: "Access denied, please provide authorization token."
        })
    }

    next();
}

export default managerMiddleware;