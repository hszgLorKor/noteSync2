
import decodeToken from "../utils/decodeToken.js";
import generateToken from "../utils/generateToken.js";

export default async function authenticateJWT(req, res, secret) {
    if (!req.body) {
        return res.status(400).send({ message: "Request body is missing" });
    }
    if (!req.body.token) {
        return res.status(400).json({ message: "Access Denied. No token provided." });
    }
    const oldToken = req.body.token;
    const decoded = decodeToken(oldToken, secret);
    if (decoded?.error === 'expired') {
        return res.status(401).send({ message: 'token expired' });
    }
    if (decoded?.error) {
        return res.status(400).send({ message: 'invalid token' });
    }
    const username = decoded.userid;
    const role = decoded.role;
    const lifetime = "10min";
    const token = generateToken(username, role, secret, lifetime);
    if (!token) {
        return res.status(400).send({ message: "unknown error" });
    }
    return res.status(200).send({token: token});
};