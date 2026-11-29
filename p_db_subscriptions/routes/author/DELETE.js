
export default async function removeLecturesSubscription(req, res, client, collection, db){
    if (!req.params.userID) {
        return res.status(400).send({ message: "userID is missing" });
    }
    const userID = parseInt(req.params.userID);
    if (!userID || isNaN(userID)) {
        return res.status(400).send({ message: "userID has to be an integer" });
    }
    if (userID < 0) {
        return res.status(400).send({message: "userID has to be > 0"})
    }
    if (!req.params.authorID) {
        return res.status(400).send({ message: "authorID is missing" });
    }
    const authorID = parseInt(req.params.authorID);
    if (!authorID || isNaN(authorID)) {
        return res.status(400).send({ message: "authorID has to be an integer" });
    }
    if (authorID < 0) {
        return res.status(400).send({message: "authorID has to be > 0"})
    }

    const query = { userID: userID, authorID: authorID };

    // Check if the subscription actually exists before attempting to delete
    if (await db.collection(collection).findOne(query)) {
        try {
            await db.collection(collection).deleteOne(query);
            return res.status(200).send({message: "Successfully removed subscription from author"});
        } catch (error) {
            console.error("Error removing lecture subscription:", error);
            return res.status(500).send({ message: "Error occurred while removing subscription in database" });
        }
    } else {
        return res.status(400).send({message : "subscription doesn't exist"});
    }
}