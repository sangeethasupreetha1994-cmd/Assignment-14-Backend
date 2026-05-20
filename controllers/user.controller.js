const userModel = require("../models/user.model");


// GET ALL USERS
const getAllUsers = async (req, res) => {

    try {

        const users = await userModel
            .find()
            .select("-password");

        res.status(200).json(users);

    } catch (err) {

        res.status(500).json({
            message: "Internal Server Error"
        });
    }
};


// GET USER BY ID
const getUserById = async (req, res) => {

    try {

        const user = await userModel
            .findById(req.params.id)
            .select("-password");

        if (!user) {

            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json(user);

    } catch (err) {

        res.status(500).json({
            message: "Internal Server Error"
        });
    }
};


// UPDATE USER
const updateUser = async (req, res) => {

    try {

        const updatedUser =
            await userModel.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true }
            ).select("-password");

        if (!updatedUser) {

            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User updated successfully",
            updatedUser
        });

    } catch (err) {

        res.status(500).json({
            message: "Internal Server Error"
        });
    }
};


// DELETE USER
const deleteUser = async (req, res) => {

    try {

        const deletedUser =
            await userModel.findByIdAndDelete(
                req.params.id
            );

        if (!deletedUser) {

            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User deleted successfully"
        });

    } catch (err) {

        res.status(500).json({
            message: "Internal Server Error"
        });
    }
};


module.exports = {
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
};