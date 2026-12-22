
const bcrypt = require("bcrypt");
const userModel = require("../models/userModel");
const generateToken = require("../utils/generateToken");

const registerUser = async (userData) => {
    const { name, email, password } = userData;

    const existingUser = await userModel.findUserByEmail(email);

    if (existingUser) {
        throw new Error("User already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await userModel.createUser({
        name,
        email,
        password: hashedPassword
    });

    const token = generateToken(newUser);

    return {
        user: newUser,
        token
    };
};

const loginUser = async (email, password) => {
    const user = await userModel.findUserByEmail(email);

    if (!user) {
        throw new Error("Invalid email or password");
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        throw new Error("Invalid email or password");
    }

    const token = generateToken(user);

    return {
        user,
        token
    };
};

module.exports = {
    registerUser,
    loginUser
};
