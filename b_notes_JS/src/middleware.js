import axios from 'axios';

const BYPASS_AUTH = false;

const roleMapper = {
    3: 'admin',
    2: 'student',
    1: 'viewer'
};

export const checkPermissions = async (req, res, allowedRoles) => {
    if (BYPASS_AUTH) return { id: 1, username: "admin", role: "admin" };

    const authHeader = req.headers.authorization;
    const token = req.cookies.token || (authHeader ? authHeader.split(' ')[1] : null);

    if (!token) {
        return res.status(401).json({ message: "No token provided" });
    }

    try {
        const TOKEN_URL = process.env.TOKEN_SERVICE_URL;
        const tokenRes = await axios.get(`${TOKEN_URL}/user/${token}`);
        const username = tokenRes.data.username;

        if (!username) {
            return res.status(401).json({ message: "Invalid session" });
        }

        const USERS_URL = process.env.USERS_DB_URL;
        const userLookup = await axios.post(`${USERS_URL}/user`, { username: username });

        const info = userLookup.data.userInformation || userLookup.data;

        // Flexible ID check: matches 'userid' from your DB screenshot
        const foundId = info.userid || info.userId || info._id || info.id;
        const foundRole = roleMapper[info.permissionLevel] || 'viewer';

        if (!foundId) {
            console.error("Auth Error: ID not found in user profile response");
            return res.status(404).json({ message: "User ID missing" });
        }

        if (allowedRoles && !allowedRoles.includes(foundRole)) {
            return res.status(403).json({ message: "Forbidden" });
        }

        return {
            id: foundId,
            username: username,
            role: foundRole
        };

    } catch (error) {
        return res.status(error.response?.status || 500).json({
            message: "Authentication failed",
            details: error.message
        });
    }
};
