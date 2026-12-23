
const Profile = require('../models/profileModel');

// GET all profiles
function getAllProfiles(req, res) {
    const profiles = Profile.getAllProfiles();

    res.status(200).json({
        success: true,
        count: profiles.length,
        data: profiles
    });
}

// GET profile by ID
function getProfileById(req, res) {
    const profile = Profile.getProfileById(req.params.id);

    if (!profile) {
        return res.status(404).json({
            success: false,
            message: 'Profile not found'
        });
    }

    res.status(200).json({
        success: true,
        data: profile
    });
}

// CREATE new profile
function createProfile(req, res) {
    const newProfile = Profile.createProfile(req.body);

    res.status(201).json({
        success: true,
        message: 'Profile created successfully',
        data: newProfile
    });
}

// UPDATE profile
function updateProfile(req, res) {
    const updatedProfile = Profile.updateProfile(
        req.params.id,
        req.body
    );

    if (!updatedProfile) {
        return res.status(404).json({
            success: false,
            message: 'Profile not found'
        });
    }

    res.status(200).json({
        success: true,
        message: 'Profile updated successfully',
        data: updatedProfile
    });
}

// DELETE profile
function deleteProfile(req, res) {
    const deletedProfile = Profile.deleteProfile(req.params.id);

    if (!deletedProfile) {
        return res.status(404).json({
            success: false,
            message: 'Profile not found'
        });
    }

    res.status(200).json({
        success: true,
        message: 'Profile deleted successfully',
        data: deletedProfile
    });
}

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};
