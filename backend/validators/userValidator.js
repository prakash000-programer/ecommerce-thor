
const Joi = require("joi");

const updateUserSchema = Joi.object({
    name: Joi.string().min(3).max(50),

    email: Joi.string().email()
}).min(1);

const validateUpdateUser = (req, res, next) => {
    const { error } = updateUserSchema.validate(req.body);

    if (error) {
        return res.status(400).json({
            success: false,
            message: error.details[0].message
        });
    }

    next();
};

module.exports = {
    validateUpdateUser
};
