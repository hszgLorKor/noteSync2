
import bcryptjs from 'bcryptjs';

const database = 'users';
const collectionName = 'users';
let db;

export default async function setupUsers(client) {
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
            required: ["id", "username", "password", "permissionLevel"],  // Specify required fields
            properties: {
                id: {
                    type: "number",
                    description: "unique identifier, set by database",
                },
                username: {
                    bsonType: "string",
                    description: "plaintext",
                },
                email: {
                    bsonType: "string",
                    description: "plaintext",
                },
                password: {
                    bsonType: "string",
                    description: "hashed using bcryptjs"
                },
                permissionLevel: {
                    bsonType: "number",
                    description: "permission level: viewer(1), student(2), admin(3)"
                }
            }
        }
    };

    // Create the collection with validation rules
    const collection = await db.createCollection(collectionName, {
        validator: validationRules
    });

    const saltRounds = 10;
    const hashedPassword = await bcryptjs.hash('passwordpassword', saltRounds);
    await db.collection(collectionName).insertOne({
        id: 1,
        username: 'admin',
        password: hashedPassword,
        email: 'admin@lobes.it',
        permissionLevel: 3
    });

    console.log(`Collection "${collectionName}" created with validation rules. Added admin as initial user with the password: passwordpassword`)
}