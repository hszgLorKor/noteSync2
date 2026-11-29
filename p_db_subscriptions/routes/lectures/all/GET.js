
export default async function allLecturesSubscriptions(req, res, client, collection, db) {
    try {
        const data = await db.collection(collection)
            .find({ lectures: true }) // Filter by lectures: true
            .project({_id: 0 }) // Select only 'userid', exclude '_id'
            .toArray();

        // Extract the values into a simple integer array
        const userIDs = data.map(doc => doc.userID);
        return res.status(200).send({ userID: userIDs });
    }
    catch (err) {
        console.error(err);
        return res.status(500).send({message: "error retrieving data from database"});
    }
}