
const database = 'files';
const collectionName = 'files';
let db;

export default async function setupFiles(client) {
    db = await client.db(database);
    const existingCollections = await db.listCollections({ name: collectionName }).toArray();
    if (existingCollections.length > 0) {
        console.log(`Collection "${collectionName}" exists. Dropping collection...`);
        await db.collection(collectionName).drop();
        console.log(`Collection "${collectionName}" dropped.`);
    }

    const validationRules = {
        $jsonSchema: {
            bsonType: "object",
            required: ["id", "authorID", "fileName", "fileUrl", "uploadTime"],
            properties: {
                id: {
                    type: "number",
                    description: "unique identifier, set by database",
                },
                lectureID: {
                    bsonType: "number",
                    description: "lectureID from lecturesDB",
                },
                authorID: {
                    bsonType: "number",
                    description: "userID from usersDB",
                },
                fileName: {
                    bsonType: "string",
                    description: "text"
                },
                fileUrl: {
                    bsonType: "string",
                    description: "text"
                },
                subject: {
                    bsonType: "string",
                    description: "text"
                },
                uploadTime: {
                    bsonType: "number",
                    description: "date of upload time",
                },
                aiSummary: {
                    bsonType: "string",
                    description: "ai summary",
                }
            }
        }
    };

    // Create the collection with validation rules
    const collection = await db.createCollection(collectionName, {
        validator: validationRules
    });
    console.log(`Collection "${collectionName}" created with validation rules.`)
}