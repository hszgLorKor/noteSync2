
const database = 'subscriptions';
const collectionName = 'subscriptions';
let db;

export default async function setupSubscriptions(client) {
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
            required: ["userID", "authorID", "lectures"],  // Specify required fields
            properties: {
                userID: {
                    type: "number",
                    description: "userID from usersDB",
                },
                authorID: {
                    bsonType: "number",
                    description: "userID from usersDB",
                },
                lectures: {
                    bsonType: "bool",
                    description: "bool",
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