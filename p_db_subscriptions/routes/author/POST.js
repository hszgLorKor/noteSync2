
export default async function subscribeToAuthor(req, res, client, collection, db){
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

    if (!req.body.authorID) {
        return res.status(400).send({ message: "authorID is missing" });
    }
    const authorID = parseInt(req.body.authorID);
    if (!authorID || isNaN(authorID)) {
        return res.status(400).send({ message: "authorID has to be an integer" });
    }
    if (authorID < 0) {
        return res.status(400).send({message: "authorID has to be > 0"})
    }

    if (await db.collection(collection).findOne({ userID: userID, authorID: authorID })) {
        return res.status(400).send({message : "subscription already exists"});
    }

    const data = {
        userID: userID,
        authorID: authorID,
        lectures: false
    };

    try {
        await db.collection(collection).insertOne(data)
        return res.status(200).send({message: "Successfully added new subscription to an author"});
    } catch (error) {
        return res.status(400).send({ message: "error occured while creating subscription in database" });
    }
}