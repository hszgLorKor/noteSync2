
import decodeToken from "../../utils/decodeToken.js";

export default function searchUser(req, res, secret) {
    if (req.params.token === undefined) {
        return res.status(400).send("No token provided");
    }
    const token = req.params.token;
    const decoded = decodeToken(token, secret);
    if (decoded?.error === 'expired') {
        return res.status(401).send({ message: 'token expired' });
    }
    if (decoded?.error) {
        return res.status(400).send({ message: 'invalid token' });
    }
    return res.status(200).send({username: decoded.userid});
};