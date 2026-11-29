
export default async function getHandler(req, res, client, collection, db) {
    if (!req.params) {
        return res.status(400).send({ message: "Request params is missing" });
    }
    if (!req.params.id) {
        return res.status(400).send({ message: "id is missing" });
    }
    const id = parseInt(req.params.id);
    if (!id || isNaN(id)) {
        return res.status(400).send({ message: "id has to be a number" });
    }
    const lecture = await db.collection(collection).findOne(
        { id: id },       // Your query criteria
        { projection: { _id: 0 } } // Projection to exclude _id
    );
    if (!lecture) {
        return res.status(400).send({ message: "No lecture found for this id" });
    }
    return res.status(200).send({lecture: lecture});
}