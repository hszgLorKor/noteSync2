
export default async function editHandler(req, res, client, collection, db) {
    if (!req.body) {
        return res.status(400).send({ message: "Request body is missing" });
    }
    if (!req.body.id) {
        return res.status(400).send({ message: "id is missing" });
    }
    const id = parseInt(req.body.id);
    if (!id || isNaN(id)) {
        return res.status(400).send({ message: "id has to be a number" });
    }
    const lectureName = req.body.lectureName || null;
    const description = req.body.description || null;
    const lecturer = req.body.lecturer || null;
    const date = parseInt(req.body.date) || null;
    const room = req.body.room || null;
    const start = req.body.start === 'true' ? true
        : req.body.start === 'false' ? false
            : undefined;
    const online = req.body.online === 'true' ? true
        : req.body.online === 'false' ? false
            : undefined;
    const information = req.body.information || null;

    if (!lectureName && !description && !lecturer && !date && !room && !start && !online && !information) {
        return res.status(400).send({ message: "No new information given" });
    }
    const updates = {};

    if (lectureName !== null) updates.lectureName = lectureName;
    if (description !== null) updates.description = description;
    if (lecturer !== null) updates.lecturer = lecturer;
    if (date !== null) updates.date = date;
    if (room !== null) updates.room = room;
    if (start !== undefined) updates.start = start;
    if (online !== undefined) updates.online = online;
    if (information !== null) updates.information = information;

    try {
        if (await db.collection(collection).findOne({ id: id })) {
            await db.collection(collection).updateOne({id: id}, {$set: updates});
            return res.status(200).send({message: "Successfully updated lecture", updates: updates});
        } else {
            return res.status(404).send({message : "lecture not found"});
        }
    }
    catch (err) {
        return res.status(500).send({message: err});
    }
}
