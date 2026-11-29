
export default async function allAuthorSubscriptions(req, res, client, collection, db) {
     try {
        const data = await db.collection(collection)
            .find({ authorID: {$gt: 0} }) // Filter out lectures (author id -1)
            .project({ _id: 0 }) // Select only 'userid', exclude '_id'
            .toArray();
        return res.status(200).send({ authorSubscriptions: data });
    }
    catch (err) {
        console.error(err);
        return res.status(500).send({message: "error retrieving data from database"});
    }
}