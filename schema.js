const Joi = require('joi');

const listingSchema = Joi.object({
    listing: Joi.object({
        title: Joi.string().required(),
        description: Joi.string().required(),
        location: Joi.string().required(),
        country: Joi.string().required(),
        price: Joi.number().required().min(0),
        images: Joi.array().items(
            Joi.object({
                url: Joi.string().uri().required(),
                filename: Joi.string().required()
            })
        ).optional()
    }).required(),

    deleteImages: Joi.array().items(Joi.string()).default([])
});

const reviewSchema = Joi.object({
    review: Joi.object({
        rating: Joi.number().required().min(1).max(5),
        comment: Joi.string().required()
    }).required()
});

// Signup validation
const userSchema = Joi.object({
    username: Joi.string()
        .trim()
        .lowercase()
        .required(),

    email: Joi.string()
        .email({ tlds: { allow: false } })
        .required(),

    password: Joi.string()
        .min(8)
        .max(128)
        .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&_])[A-Za-z\d@$!%*?&_]{8,}$/)
        .required()
        .messages({
            'string.pattern.base': 'Password must contain at least one uppercase, one lowercase, one number, and one special character (@$!%*?&_).',
            'string.min': 'Password must be at least 8 characters long.'
        }),
    confirmPassword: Joi.string().optional()
});

module.exports = { listingSchema, reviewSchema, userSchema };