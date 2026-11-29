import compareHashedString from "../../../utils/compareHashedString.js";
import hashString from "../../../utils/hashString.js";

export default async function changePasswordHandler(req, res, client, collection, db) {
    if (!req.body) {
        return res.status(400).send({ message: "Request body is missing" });
    }
    let {username, newPassword} = req.body;
    let user;
    let hashedPassword;
    if (username && newPassword) {
        try {
            username= username.toLowerCase()
            user = await db.collection(collection).findOne({username: username})
        } catch (err) {
            return res.status(500).send({message: "error retrieving data from database"});
        }
    } else {
        if (!username) {
            return res.status(403).send({message: "username is required"});
        }
        if (!newPassword) {
            return res.status(403).send({message: "new password is required"});
        }
        return res.status(500).send({message: "unknown error"});
    }
    if (user) {
        hashedPassword = user.password;
        if (await compareHashedString(newPassword, hashedPassword)) {
            return res.status(403).send({message: "new password cannot be old password"});
        }
        const newHashedPassword = await hashString(newPassword)
        await db.collection(collection).updateOne({username: username}, {$set: {password: newHashedPassword}});
        return res.status(200).json({message: "password successfully changed"});
    } else {
        return res.status(404).send({message: "username does not exist"});
    }
}