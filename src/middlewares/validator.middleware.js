const {body , validationResult} = require('express-validator')

const respondWithValidationErrors = (req,res,next) =>{
    const errors = validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json({errors: errors.array()})
    }
    next()
}

const registerUserValidation = [
    body("username")
    .isString()
    .withMessage("username must be string")
    .isLength({min:3})
    .withMessage("username must be at least 3 characters long"),

    body("email")
        .isEmail()
        .withMessage("Invalid email address"),

    body("password")
        .isLength({min: 6})
        .withMessage("password must be at least 6 characters long"),
    body("fullName.firstName")
        .isString()
        .withMessage("First name will be string")
        .notEmpty()
        .withMessage("First name is required"),
     body("fullName.lastName")
        .isString()
        .withMessage("Last name will be string")
        .notEmpty()
        .withMessage("Last name is required"),
     

        respondWithValidationErrors
    
]
const loginUserValidation = [
    body("username")
       .optional()
       .isString()
       .withMessage("username must be string"),

    body("email")
    .optional()
    .isEmail()
    .withMessage("Invalid email address"),

    body("password")
    .isLength({min:6})
    .withMessage("password must be at least 6 characters long"),

    (req,res,next) =>{
        if(!req.body.username && !req.body.email){
            return res.status(400).json({errors:[{msg: "Either username or email is required"}]})
        }
        respondWithValidationErrors(req,res,next);
    }

]

module.exports = {
    registerUserValidation,
    loginUserValidation
}