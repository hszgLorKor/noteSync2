
import decodeToken from "../../utils/decodeToken.js";

export default function authenticateJWT(req, res, secret) {
    if (!req.body) {
        return res.status(400).send({ message: "Request body is missing" });
    }
    if (!req.body.token) {
        return res.status(400).send({ message: "token is missing" });
    }
    if (!req.body.allowedRoles) {
        return res.status(400).send({ message: "allowedRoles are missing" });
    }
    const token = req.body.token;
    const decoded = decodeToken(token, secret);
    if (decoded?.error === 'expired') {
        return res.status(401).send({ message: 'token expired' });
    }
    if (decoded?.error) {
        return res.status(400).send({ message: 'invalid token' });
    }
    const role = decoded.role;

    const allowedRoles = req.body.allowedRoles ?? [];
    if (allowedRoles.includes(role)) {
        return res.status(200).send({message: "user permission matches allowed roles." });
    } else {
        return res.status(403).send({ message: "user permission does not match" });
    }
};