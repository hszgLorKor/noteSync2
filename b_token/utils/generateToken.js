import jwt from 'jsonwebtoken';

export default function generateToken(username, role, secret, lifetime) {
    if (!username || !role || !secret || !lifetime) {
        return false;
    }
    const payload = {
        userid: username,          // userid: the unique name of the user not the id in the database!!
        role: role       // role of the user (e.g., 'admin', 'viewer', 'editor', 'poster')
    };
    return jwt.sign(payload, secret, { expiresIn: lifetime });
}