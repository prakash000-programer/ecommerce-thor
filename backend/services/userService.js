
const userModel = require("../models/userModel");

const getAllUsers = async () => {
    return await userModel.getAllUsers();
};

const getUserById = async (id) => {
    const user = await userModel.findUserById(id);

    if (!user) {
        throw new Error("User not found");
    }

    return user;
};

const updateUser = async (id, userData) => {
    const existingUser = await userModel.findUserById(id);

    if (!existingUser) {
        throw new Error("User not found");
    }

    return await userModel.updateUser(id, userData);
};

const deleteUser = async (id) => {
    const existingUser = await userModel.findUserById(id);

    if (!existingUser) {
        throw new Error("User not found");
    }

    return await userModel.deleteUser(id);
};

module.exports = {
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
};
