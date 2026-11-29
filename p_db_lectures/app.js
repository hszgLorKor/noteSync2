

import express from 'express';
import {MongoClient} from 'mongodb';
import addHandler from "./routes/add/POST.js";
import editHandler from "./routes/edit/PUT.js";
import nextHandler from "./routes/next/GET.js";
import getHandler from "./routes/GET.js";

const app = express();
app.use(express.json());
const router = express.Router();

const PORT = process.env.PORT || "undefined";
const uri = process.env.CONNECTION_STRING || "undefined";
const database = 'lectures';
const collection = "lectures";
let client;
let db;
const start = Date.now();

if (uri === "undefined") {
    console.log("Missing uri");
    process.exit(1);
}
if (PORT === "undefined") {
    console.log("Missing PORT");
    process.exit(1);
}

await startConnection();

// add new lecture
router.post('/add', async (req, res) => {
    addHandler(req, res, client, collection, db);
})

// edit existing lecture
router.put('/edit', async (req, res) => {
    editHandler(req, res, client, collection, db);
})

// get next lectures
router.get('/next/:count', async (req, res) => {
    nextHandler(req, res, client, collection, db);
})
// get specific lecture
router.get('/one/:id', async (req, res) => {
    getHandler(req, res, client, collection, db);
})


router.get('/health', async (req, res) => {
    const uptime = Date.now() - start;
    try {
        await client.db('admin').command({ ping: 1 });
        return res.status(200).send({message:'p_db_lectures is healthy and connected to DB', uptime: uptime});
    } catch (error) {
        console.error('p_db_lectures health check failed:', error);
        return res.status(500).send('p_db_lectures is unhealthy');
    }
});

app.use('/', router);

app.listen(PORT, () => {
    console.log(`lectures-Database listening on ${PORT}`);
})

//close database connection on script ending
process.on('exit', async () => {
    client.close().then(r => process.exit(0));
})
process.on('SIGINT', async () => {
    client.close().then(r => process.exit(0));
})
process.on('SIGTERM', async () => {
    client.close().then(r => process.exit(0));
})


async function startConnection() {
    client = new MongoClient(uri);
    try {
        // Connect to the MongoDB cluster
        await client.connect();
        console.log('Connected to MongoDB');
        db = await client.db(database);
        console.log('Connected to lectures-database');
    }
    catch (err) {
        console.error(err);
    }
}
