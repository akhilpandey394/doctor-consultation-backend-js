const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {

    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            success: false,
            message: "Access token is required"
        });
    }

    const token = authHeader.split(" ")[1];

    try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    console.log("Decoded User:", decoded);

    req.user = decoded;

    next();

} catch (error) {
    console.log("JWT Error:", error);

    return res.status(401).json({
        success: false,
        message: error.message
    });
}

};

module.exports = authMiddleware;