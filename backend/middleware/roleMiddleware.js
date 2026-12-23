
const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {

        // Check authenticated user
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Authentication required."
            });
        }

        // Check user's role
        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: "Access forbidden. Insufficient permissions."
            });
        }

        next();
    };
};

module.exports = {
    authorizeRoles
};
