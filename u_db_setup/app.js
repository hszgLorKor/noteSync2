import { MongoClient } from 'mongodb';
import setupUsers from "./setup/setupUsers.js";
import setupFiles from "./setup/setupFiles.js";
import setupLectures from "./setup/setupLectures.js";
import setupSubscriptions from "./setup/setupSubscriptions.js";
import fillLectures from "./setup/fillLectures.js";

const uri = process.env.CONNECTION_STRING || "undefined";
let client;

if (uri === "undefined") {
    console.log("Missing uri");
    process.exit(1);
}

async function startScript() {
    client = new MongoClient(uri);
    try {
        // Connect to the MongoDB cluster
        await client.connect();
        console.log('Connected to MongoDB');
        await setupUsers(client);
        await setupLectures(client);
        await setupFiles(client);
        await setupSubscriptions(client);
        await fillLectures(client);
    }
    catch (error) {
        console.error(error);
    }
}
async function main() {
    await startScript();
    await client.close();
}

await main();



