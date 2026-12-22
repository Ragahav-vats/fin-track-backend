const User = require("../models/User");

// Get Profile
const getProfile = async (req, res) => {
    try {
        // Get Logged-in User Profile
const user = await User.findById(req.user.id).select(
    "-password"
);

if (!user) {
    return res.status(404).json({
        success: false,
        message: "User not found"
    });
}

return res.status(200).json({
    success: true,
    message: "Profile fetched successfully",
    user
});
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch profile",
            error: error.message
        });
    }
};

// Update Profile
const updateProfile = async (req, res) => {
    try {
        // Get Editable Fields
const { name, phone, address, profileImage } = req.body;

const updateData = {};

if (name !== undefined) updateData.name = name;
if (phone !== undefined) updateData.phone = phone;
if (address !== undefined) updateData.address = address;
if (profileImage !== undefined) updateData.profileImage = profileImage;

// Check Empty Request
if (Object.keys(updateData).length === 0) {
    return res.status(400).json({
        success: false,
        message: "Please provide profile details to update"
    });
}

// Update User Profile
const user = await User.findByIdAndUpdate(
    req.user.id,
    { $set: updateData },
    {
        new: true,
        runValidators: true
    }
).select("-password");

if (!user) {
    return res.status(404).json({
        success: false,
        message: "User not found"
    });
}

return res.status(200).json({
    success: true,
    message: "Profile updated successfully",
    user
});
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to update profile",
            error: error.message
        });
    }
};

module.exports = {
    getProfile,
    updateProfile
};