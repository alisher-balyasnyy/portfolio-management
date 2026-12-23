
function validateProfile(req, res, next) {
    const { name, email, professionalTitle, biography } = req.body;

    // Check required fields
    if (!name || !email || !professionalTitle || !biography) {
        return res.status(400).json({
            success: false,
            message: 'All fields are required',
            requiredFields: [
                'name',
                'email',
                'professionalTitle',
                'biography'
            ]
        });
    }

    // Check that all fields are strings
    if (
        typeof name !== 'string' ||
        typeof email !== 'string' ||
        typeof professionalTitle !== 'string' ||
        typeof biography !== 'string'
    ) {
        return res.status(400).json({
            success: false,
            message: 'All fields must be strings'
        });
    }

    // Check empty spaces
    if (
        !name.trim() ||
        !email.trim() ||
        !professionalTitle.trim() ||
        !biography.trim()
    ) {
        return res.status(400).json({
            success: false,
            message: 'Fields cannot contain only empty spaces'
        });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
        return res.status(400).json({
            success: false,
            message: 'Invalid email format'
        });
    }

    // Pass request to the next middleware or controller
    next();
}

module.exports = validateProfile;
