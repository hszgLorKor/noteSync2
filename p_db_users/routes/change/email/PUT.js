
export default async function changeEmailHandler(req, res, client, collection, db) {
    if (!req.body) {
        return res.status(400).send({ message: "Request body is missing" });
    }
    let {username, newEmail} = req.body;
    let user;
    username= username.toLowerCase()
    if (username && newEmail) {
        try {
            user = await db.collection(collection).findOne({username: username})
        } catch (err) {
            return res.status(500).send({message: "error retrieving data from database"});
        }
    } else {
        if (!username) {
            return res.status(403).send({message: "username is required"});
        }
        if (!newEmail) {
            return res.status(403).send({message: "new email is required"});
        }
        return res.status(500).send({message: "unknown error"});
    }
    if (user) {
        if (await db.collection(collection).findOne({email: { $regex: newEmail, $options: "i" }})) {
            return res.status(403).send({message: "email already linked to an account"});
        }
        await db.collection(collection).updateOne({username: username}, {$set: {email: newEmail}})
        return res.status(200).json({message: "email successfully updated"});
    } else {
        return res.status(404).send({message: "username does not exist"});
    }
}