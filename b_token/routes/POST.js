
import generateToken from "../utils/generateToken.js";

export default function tokenGenerator(req, res, secret) {
    if (!req.body) {
        return res.status(400).send({ message: "Request body is missing" });
    }
    if (!req.body.username) {
        return res.status(400).send({ message: "username is missing" });
    }
    if (!req.body.role) {
        return res.status(400).send({ message: "role is missing" });
    }
    const username = req.body.username;
    const role = req.body.role;
    const lifetime = req.body.lifetime || "10min";
    const token = generateToken(username, role, secret, lifetime);
    if (!token) {
        return res.status(400).send({ message: "unknown error" });
    }
    return res.status(200).send({token: token});
}