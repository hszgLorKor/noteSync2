import axios from 'axios';

const BYPASS_AUTH = false;


const roleMapper = {
    3: 'admin',
    2: 'student',
    1: 'viewer'
};

export const checkPermissions = async (req, res, allowedRoles) => {
    // Fail-safe URL initialization
    const TOKEN_URL = process.env.TOKEN_SERVICE_URL || "undefined";
    const USERS_URL = process.env.USERS_DB_URL || "undefined";

    if (BYPASS_AUTH) {
        return { id: 27, username: "DEVAFU-027", role: "admin" };
    }

    if (TOKEN_URL === "undefined" || USERS_URL === "undefined") {
        console.error("Critical Error: Missing environment URLs (TOKEN_SERVICE or USERS_DB).");
        return res.status(500).json({ error: "Internal configuration error" }) && null;
    }

    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ message: "No token provided" }) && null;
    }

    try {
        const tokenRes = await axios.get(`${TOKEN_URL}/user/${token}`);
        const username = tokenRes.data.username;

        if (!username) {
            return res.status(401).json({ message: "Invalid session" }) && null;
        }

        const userLookup = await axios.post(`${USERS_URL}/user`, { username:username });
        const info = userLookup.data.userInformation || userLookup.data;

        if (!info) {
            return res.status(404).json({ message: "User not found in database" }) && null;
        }

        const userRole = roleMapper[info.permissionLevel] || 'viewer';

        if (allowedRoles && !allowedRoles.includes(userRole)) {
            console.log(`Access Denied: User ${username} is ${userRole}, but needs ${allowedRoles}`);
            return res.status(403).json({ message: "Forbidden" }) && null;
        }

        return {
            id: info.id, // Maps to userID in your subscription DB
            username: username,
            role: userRole
        };

    } catch (error) {
        console.error("Middleware Error:", error.message);
        return res.status(401).json({ error: "Auth failed", details: error.message }) && null;
    }
};
