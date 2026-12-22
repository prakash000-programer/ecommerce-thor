
const Joi = require("joi");

const productSchema = Joi.object({
    name: Joi.string().min(2).max(100).required(),

    description: Joi.string().allow("").optional(),

    price: Joi.number().positive().required(),

    stock: Joi.number().integer().min(0).required(),

    category: Joi.string().required()
});

const validateProduct = (req, res, next) => {
    const { error } = productSchema.validate(req.body);

    if (error) {
        return res.status(400).json({
            success: false,
            message: error.details[0].message
        });
    }

    next();
};

module.exports = {
    validateProduct
};
