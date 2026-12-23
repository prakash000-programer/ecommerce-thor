
const userService = require("../services/userService");

// Get logged-in user's profile
const getProfile = async (req, res, next) => {
    try {
        const userId = req.user.id;

        const user = await userService.getUserProfile(userId);

        return res.status(200).json({
            success: true,
            message: "Profile retrieved successfully",
            data: user
        });

    } catch (error) {
        next(error);
    }
};

// Update logged-in user's profile
const updateProfile = async (req, res, next) => {
    try {
        const userId = req.user.id;

        const updatedUser = await userService.updateUserProfile(
            userId,
            req.body
        );

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            data: updatedUser
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    getProfile,
    updateProfile
};
