
export default async function subscribeToLectures(req, res, client, collection, db){
    if (!req.body) {
        return res.status(400).send({ message: "Request body is missing" });
    }
    if (!req.body.userID) {
        return res.status(400).send({ message: "userID is missing" });
    }
    const userID = parseInt(req.body.userID);
    if (!userID || isNaN(userID)) {
        return res.status(400).send({ message: "userID has to be an integer" });
    }
    if (userID < 0) {
        return res.status(400).send({message: "userID has to be > 0"})
    }
    if (await db.collection(collection).findOne({ userID: userID, lectures: true })) {
        return res.status(400).send({message : "subscription already exists"});
    }

    const data = {
        userID: userID,
        authorID: -1,
        lectures: true
    };

    try {
        await db.collection(collection).insertOne(data)
        return res.status(200).send({message: "Successfully added new lectures-subscription"});
    } catch (error) {
        return res.status(400).send({ message: "error occurred while creating subscription in database" });
    }
}