
const database = 'lectures';
const collectionName = 'lectures';
let db;

export default async function setupLectures(client) {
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
            required: ["id", "lectureName", "description", "lecturer", "date", "room", "start", "online", "information"],  // Specify required fields
            properties: {
                id: {
                    type: "number",
                    minimum: 1,
                    description: "unique ID for each event"
                },
                lectureName: {
                    bsonType: "string",
                    description: "plaintext",
                },
                description: {
                    bsonType: "string",
                    description: "Vorlesung/Seminar",
                },
                lecturer: {
                    bsonType: "string",
                    description: "Name des Dozenten"
                },
                date: {
                    bsonType: "number",
                    description: "date of event"
                },
                room: {
                    bsonType: "string",
                    description: "plaintext",
                },
                start: {
                    bsonType: "bool",
                    description: "standard: yes (-> yes it will start)"
                },
                online: {
                    bsonType: "bool",
                    description: "standard: no (-> no will be in uni)"
                },
                information: {
                    bsonType: "string",
                    description: "additional information, standard empty",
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