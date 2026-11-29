

export default async function changeUsernameHandler(req, res, client, collection, db) {
    if (!req.body) {
        return res.status(400).send({ message: "Request body is missing" });
    }
    let {username, newUsername} = req.body;
    let user;
    if (username && newUsername) {
        username= username.toLowerCase()
        newUsername= newUsername.toLowerCase()
        try {
            user = await db.collection(collection).findOne({username: username})
        } catch (err) {
            return res.status(500).send({message: "error retrieving data from database"});
        }
    } else {
        if (!username) {
            return res.status(403).send({message: "username is required"});
        }
        if (!newUsername) {
            return res.status(403).send({message: "new username is required"});
        }
        return res.status(500).send({message: "unknown error"});
    }
    if (user) {
        if (await db.collection(collection).findOne({username: newUsername})) {
            return res.status(403).send({message: "newUsername already registered"});
        }
        await db.collection(collection).updateOne({username: username}, {$set: {username: newUsername}})
        return res.status(200).json({message: "username successfully updated"});
    } else {
        return res.status(404).send({message: "username does not exist"});
    }
}