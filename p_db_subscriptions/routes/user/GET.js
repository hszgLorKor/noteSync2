
export default async function userInformation(req, res, client, collection, db){
    let userID;
    if (req.params.userID === undefined) {
        return res.status(400).send('No valid userID found');
    } else {
        userID = parseInt(req.params.userID)
    }
    if (!userID ||isNaN(userID)) {
        return res.status(400).send({message: "userID has to be an integer"})
    }
    if (userID < 0) {
        return res.status(400).send({message: "userID has to be > 0"})
    }
    try {
        const data = await db.collection(collection)
            .find({userID: userID}) // Find subscriptions where the subscriber is the user
            .project({ _id: 0 })
            .toArray();
        return res.status(200).send({subscriptions: data});
    }
    catch (err) {
        console.error(err);
        return res.status(500).send({message: "error retrieving data from database"});
    }
}