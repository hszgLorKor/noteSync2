
export default async function allUsersInformation(req, res, client, collection, db){
    try {
        const data = await db.collection(collection) // Ensure you add quotes around the collection name
            .find({}, { projection: { _id: 0, password: 0 } })
            .sort({id: 1}) // Sort by date ascending
            .toArray();
        return res.status(200).send({data});
    } catch (err) {
        console.log(err);
        res.status(500).send({message : "Error while retrieving data from database, please try again later."});
    }
}