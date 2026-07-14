const { body, validationResult } = require('express-validator');

function handleValidationErrors(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const formatted = {};
    errors.array().forEach(err => {
      formatted[err.path] = err.msg;
    });
    return res.status(400).json({
      status: 'error',
      message: 'Validation failed',
      errors: formatted
    });
  }
  next();
}

const registerRules = [
  body('firstName')
    .trim()
    .notEmpty()
    .withMessage('First name is required')
    .isLength({ max: 50 })
    .withMessage('First name must be at most 50 characters'),
  body('lastName')
    .trim()
    .notEmpty()
    .withMessage('Last name is required')
    .isLength({ max: 50 })
    .withMessage('Last name must be at most 50 characters'),
  body('email')
    .trim()
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail(),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long')
    .isLength({ max: 128 })
    .withMessage('Password must be at most 128 characters'),
  body('phone')
    .optional({ values: 'falsy' })
    .trim()
];

const loginRules = [
  body('email')
    .trim()
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
];

const hotelCreateRules = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Hotel name is required')
    .isLength({ max: 100 })
    .withMessage('Hotel name must be at most 100 characters'),
  body('city')
    .trim()
    .notEmpty()
    .withMessage('City is required')
    .isLength({ max: 100 })
    .withMessage('City must be at most 100 characters'),
  body('description')
    .optional()
    .isLength({ max: 2000 })
    .withMessage('Description must be at most 2000 characters'),
  body('country')
    .optional()
    .isLength({ max: 100 })
    .withMessage('Country must be at most 100 characters'),
  body('address')
    .optional()
    .isLength({ max: 255 })
    .withMessage('Address must be at most 255 characters'),
  body('starRating')
    .optional()
    .isInt({ min: 1, max: 5 })
    .withMessage('Star rating must be an integer between 1 and 5'),
  body('pricePerNight')
    .optional()
    .isDecimal()
    .toFloat()
    .isFloat({ min: 0 })
    .withMessage('Price per night must be a positive number'),
  body('amenities')
    .optional()
    .isArray()
    .withMessage('Amenities must be an array')
];

const hotelUpdateRules = [
  body('name')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Hotel name must be at most 100 characters'),
  body('city')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('City must be at most 100 characters'),
  body('description')
    .optional()
    .isLength({ max: 2000 })
    .withMessage('Description must be at most 2000 characters'),
  body('country')
    .optional()
    .isLength({ max: 100 })
    .withMessage('Country must be at most 100 characters'),
  body('address')
    .optional()
    .isLength({ max: 255 })
    .withMessage('Address must be at most 255 characters'),
  body('starRating')
    .optional()
    .isInt({ min: 1, max: 5 })
    .withMessage('Star rating must be an integer between 1 and 5'),
  body('pricePerNight')
    .optional()
    .isDecimal()
    .toFloat()
    .isFloat({ min: 0 })
    .withMessage('Price per night must be a positive number'),
  body('amenities')
    .optional()
    .isArray()
    .withMessage('Amenities must be an array')
];

module.exports = {
  handleValidationErrors,
  registerRules,
  loginRules,
  hotelCreateRules,
  hotelUpdateRules
};
