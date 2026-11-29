
export default async function permissionLevelHandler(req, res, client, collection, db) {
    if (!req.params) {
        return res.status(404).send('Not Found');
    }
    let { username } = req.params;
    if (!username) {
        return res.status(401).send({message: 'username is required'});
    }
    try {
        username= username.toLowerCase()
        const user = await db.collection(collection).findOne({username: username});
        if (user) {
            // Return the permissionLevel of the found user
            const level = user.permissionLevel;
            return res.status(200).json({permissionLevel : level});
        } else {
            return res.status(404).send({message: "user not found in the database"}); // or handle accordingly if user not found
        }
    }
    catch (err) {
        console.log(err);
        return res.status(500).send({message: "database error"});
    }
}