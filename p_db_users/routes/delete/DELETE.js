
export default async function deleteHandler(req, res, client, collection, db){
    if (!req.params) {
        return res.status(400).send({ message: "Request param is missing" });
    }
    if (!req.params.username) {
        return res.status(400).send({ message: "username is missing" });
    }
    let user;
    let username = req.params.username;
    username= username.toLowerCase()
    user = await db.collection(collection).findOne({username: username})
    if (!user) {
        return res.status(404).send({ message: "User not found" });
    }
    await db.collection(collection).deleteOne({username: username});
    return res.status(200).send({message: "User deleted successfully"});
}