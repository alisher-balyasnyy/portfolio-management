
function notFound(req, res, next) {
    res.status(404).json({
        success: false,
        message: `Route not found: ${req.method} ${req.originalUrl}`
    });
}

function errorHandler(err, req, res, next) {
    console.error(err.stack);

    // Handle invalid JSON
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({
            success: false,
            message: 'Invalid JSON format'
        });
    }

    // Handle unexpected errors
    res.status(500).json({
        success: false,
        message: 'Internal Server Error'
    });
}

module.exports = {
    notFound,
    errorHandler
};
