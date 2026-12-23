
let profiles = [
    {
        id: 1,
        name: "Alisher",
        email: "alisher@gmail.com",
        professionalTitle: "Backend Developer",
        biography: "Software Engineering student interested in backend development."
    },
    {
        id: 2,
        name: "Arsen",
        email: "arsen@gmail.com",
        professionalTitle: "Frontend Developer",
        biography: "Frontend developer interested in web technologies."
    },
    {
        id: 3,
        name: "Alnur",
        email: "alnur@gmail.com",
        professionalTitle: "Full Stack Developer",
        biography: "Developer interested in full stack development."
    }
];

// Get all profiles
function getAllProfiles() {
    return profiles;
}

// Get profile by ID
function getProfileById(id) {
    return profiles.find(profile => profile.id === Number(id));
}

// Create new profile
function createProfile(profileData) {
    const newProfile = {
        id: profiles.length > 0
            ? Math.max(...profiles.map(profile => profile.id)) + 1
            : 1,
        name: profileData.name,
        email: profileData.email,
        professionalTitle: profileData.professionalTitle,
        biography: profileData.biography
    };

    profiles.push(newProfile);

    return newProfile;
}

// Update profile
function updateProfile(id, profileData) {
    const profile = getProfileById(id);

    if (!profile) {
        return null;
    }

    profile.name = profileData.name;
    profile.email = profileData.email;
    profile.professionalTitle = profileData.professionalTitle;
    profile.biography = profileData.biography;

    return profile;
}

// Delete profile
function deleteProfile(id) {
    const index = profiles.findIndex(profile => profile.id === Number(id));

    if (index === -1) {
        return null;
    }

    const deletedProfile = profiles.splice(index, 1);

    return deletedProfile[0];
}

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};
