
export default async function nextHandler(req, res, client, collection, db) {
    let count;
    if (req.params.count === undefined) {
        count = 2;
    } else {
        count = parseInt(req.params.count)
    }
    if (!count ||isNaN(count)) {
        return res.status(400).send({message: "count has to be a number"})
    }
    if (count < 1) {
        return res.status(400).send({message: "count has to be >1"})
    }
    if (count > 100) {
        return res.status(400).send({message: "can't display more than 100 lectures"})
    }
    try {
        const currentDate = Date.now();
        const data = await db.collection(collection) // Ensure you add quotes around the collection name
            .find({date: {$gte: currentDate}}) // Find lectures with date >= currentDate
            .project({ _id: 0 }) // Select only 'userid', exclude '_id'
            .sort({date: 1}) // Sort by date ascending
            .limit(count)
            .toArray();
        return res.status(200).send({data});
    }
    catch (err) {
        console.error(err);
        return res.status(500).send({message: "error retrieving data from database"});
    }
}
