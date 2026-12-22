const express = require("express");
const router = express.Router();

const {
    validateRegister,
    validateLogin
} = require("../validators/authValidator");

const authController = require("../controllers/authController");

router.post(
    "/register",
    validateRegister,
    authController.register
);

router.post(
    "/login",
    validateLogin,
    authController.login    
);

module.exports = router;