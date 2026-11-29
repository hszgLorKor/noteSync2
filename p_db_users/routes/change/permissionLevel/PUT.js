
export default async function changePermissionHandler(req, res, client, collection, db) {
    if (!req.body) {
        return res.status(400).send({ message: "Request body is missing" });
    }
    if (!req.body.username) {
        return res.status(400).send({ message: "Username is missing" });
    }
    let username = req.body.username;
    username= username.toLowerCase()
    if (!req.body.permissionLevel) {
        return res.status(400).send({ message: "New permissionLevel is missing" });
    }
    const permissionLevel = parseInt(req.body.permissionLevel);
    if (permissionLevel > 3 || permissionLevel < 1) {
        return res.status(400).send({ message: "permissionLevel currently only allows 1, 2 or 3" });
    }

    if (!await db.collection(collection).findOne({username: username})) {
        return res.send(404).send({message: "User does not exist"});
    }
    if (permissionLevel === 3) {
        await db.collection(collection).updateOne({username: username}, {$set: {permissionLevel: 3}})
        return res.status(200).send({message: `Permission Level of ${username} updated to admin`});
    }
    if (permissionLevel === 2) {
        await db.collection(collection).updateOne({username: username}, {$set: {permissionLevel: 2}})
        return res.status(200).send({message: `Permission Level of ${username} updated to student`});
    }
    if (permissionLevel === 1) {
        await db.collection(collection).updateOne({username: username}, {$set: {permissionLevel: 1}})
        return res.status(200).send({message: `Permission Level of ${username} updated to viewer`});
    }
    return res.status(404).send({message : "New role doesn't match existing roles."})

}