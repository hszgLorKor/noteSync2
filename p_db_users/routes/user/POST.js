
export default async function userInformation(req, res, client, collection, db) {
    if (!req.body) {
        return res.status(400).send({ message: "Request body is missing" });
    }
    if (!req.body.userid && !req.body.username && !req.body.email) {
        return res.status(400).send({ message: "no identification parameter given, send userid, username or email" });
    }
    if (req.body.userid) {
        const userid = parseInt(req.body.userid);
        if (!userid || isNaN(userid)) {
            return res.status(400).send({message: "userid has to be an integer"});
        }
        if (userid < 1) {
            return res.status(400).send({message: "userid has to be >0"});
        }
        try {
            const user = await db.collection(collection).findOne(
                { id: userid },
                { projection: { _id: 0 } }
            );
            if (user) {
                return res.status(200).json( {userInformation : user} );
            } else {
                return res.status(404).send({message: "user not found in the database"}); // or handle accordingly if user not found
            }
        }
        catch (err) {
            console.log(err);
            return res.status(500).send({message: "database error"});
        }
    }
    if (req.body.username) {
        let username = req.body.username;
        username= username.toLowerCase()
        try {
            const user = await db.collection(collection).findOne(
                {username: username},
                { projection: { _id: 0 } }
            );
            if (user) {
                return res.status(200).json( {userInformation : user} );
            } else {
                return res.status(404).send({message: "user not found in the database"}); // or handle accordingly if user not found
            }
        }
        catch (err) {
            console.log(err);
            return res.status(500).send({message: "database error"});
        }
    }
    if (req.body.email) {
        try {
            const user = await db.collection(collection).findOne(
                { $regex: req.body.email, $options: "i" },
                { projection: { _id: 0 } }
            );
            if (user) {
                return res.status(200).json( {userInformation : user} );
            } else {
                return res.status(404).send({message: "user not found in the database"}); // or handle accordingly if user not found
            }
        }
        catch (err) {
            console.log(err);
            return res.status(500).send({message: "database error"});
        }
    }
}