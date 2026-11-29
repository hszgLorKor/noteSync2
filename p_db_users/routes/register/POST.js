
import hashString from "../../utils/hashString.js";

export default async function registerHandler(req, res, client, collection, db) {
    let user;
    let dbPassword;
    if (!req.body) {
        return res.status(400).send({ message: "Request body is missing" });
    }
    let { username, password, email, permissionLevel } = req.body;
    if (!username) {
        return res.status(400).send({ message: "username is required" });
    }
    username= username.toLowerCase()
    if (!password) {
        return res.status(400).send({ message: "password is required" });
    }
    if (!email) {
        return res.status(400).send({ message: "email is required" });
    }
    if (!permissionLevel) {
        permissionLevel = 2;
    }
    permissionLevel = parseInt(permissionLevel);
    if (permissionLevel < 1 || permissionLevel > 3) {
        return res.status(400).send({message: "currently permissionLevel can only be 1, 2 or 3"})
    }

    user = await db.collection(collection).findOne({username: username})
    if (user) {
        return res.status(400).json({message: "username must be unique"});
    }
    user = await db.collection(collection).findOne({email: email})
    if (user) {
        return res.status(400).json({message: "email already registered"});
    }
    try {
        dbPassword = await hashString(password);
    } catch (err) {
        return res.status(500).send({message: "error while trying to hash password"});
    }
    let id;
    try {
        const user = await db.collection(collection).find().sort({ id: -1 }).limit(1).toArray()
        if (user[0]) {
            const highestId = parseInt(user[0].id);
            id = highestId + 1;
        } else { id = 1; }

    } catch (error) {
        return res.status(500).send({message : "error retrieving data from database"});
    }
    try {
        await db.collection(collection).insertOne({
            id: id,
            username: username,
            password: dbPassword,
            email: email,
            permissionLevel: permissionLevel
        });
        return res.status(200).json({message: "user successfully registered", userid: id, permissionLevel: permissionLevel});
    } catch (err) {
        console.log(err);
        return res.status(500).send({message: "error while inserting data"});
    }
}