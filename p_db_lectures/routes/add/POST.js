
export default async function addHandler(req, res, client, collection, db) {
    if (!req.body) {
        return res.status(400).send({ message: "Request body is missing" });
    }
    if (!req.body.lectureName) {
        return res.status(400).send({ message: "lectureName is missing" });
    }
    if (!req.body.date) {
        return res.status(400).send({ message: "date is missing" });
    }
    let id;
    try {
        const lecture = await db.collection(collection).find().sort({ id: -1 }).limit(1).toArray()
        if (lecture[0]) {
            const highestId = parseInt(lecture[0].id);
            id = highestId + 1;
        } else { id = 1; }

    } catch (error) {
        return res.status(500).send({message : "error retrieving data from database"});
    }
    const lectureName = req.body.lectureName;
    const description = req.body.description || "no description";
    const lecturer = req.body.lecturer || "unknown lecturer";
    const date = parseInt(req.body.date);
    const room = req.body.room || "unknown room";
    const start = typeof req.body.start === 'boolean' ? req.body.start : false;
    const online = typeof req.body.online === 'boolean' ? req.body.online : false;
    const information = req.body.information || "";

    const data = {
        id: id,
        lectureName: lectureName,
        description: description,
        lecturer: lecturer,
        date: date,
        room: room,
        start: start,
        online: online,
        information: information
    };

    try {
        await db.collection(collection).insertOne(data)
        return res.status(200).send({message: `Successfully added new lecture with id: ${id}`});
    }
    catch (error) {
        return res.status(500).send({message : "error inserting data in database"});
    }
}
