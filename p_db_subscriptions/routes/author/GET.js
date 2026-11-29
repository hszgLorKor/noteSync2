
export default async function getAuthorSubcsriptions(req, res, client, collection, db){
    if (!req.params) {
        return res.status(404).send('Not Found');
    }
    let authorID  = req.params.authorID;
    if (!authorID) {
        return res.status(401).send({message: 'authorID is required'});
    }
    authorID = parseInt(authorID);
    if (!authorID || isNaN(authorID)) {
        return res.status(400).send({ message: "authorID has to be an integer" });
    }
    if (authorID < 0) {
        return res.status(400).send({message: "authorID has to be > 0"})
    }
    try {
        const data = await db.collection(collection)
            .find({ authorID: authorID })
            .project({ _id: 0 })
            .toArray();
        const userIDs = data.map(doc => doc.userID);
        return res.status(200).send({ subscribedUserIDs: userIDs });
    }
    catch (err) {
        console.error(err);
        return res.status(500).send({message: "error retrieving data from database"});
    }
}