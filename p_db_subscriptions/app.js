
import express from 'express';
import {MongoClient} from 'mongodb';
import userInformation from "./routes/user/GET.js";
import subscribeToLectures from "./routes/lectures/POST.js";
import removeLecturesSubscription from "./routes/lectures/DELETE.js";
import allLecturesSubscriptions from "./routes/lectures/all/GET.js";
import subscribeToAuthor from "./routes/author/POST.js";
import removeAuthorSubscription from "./routes/author/DELETE.js";
import allAuthorSubscriptions from "./routes/authors/all/GET.js";
import getAuthorSubcsriptions from "./routes/author/GET.js";

const app = express();
app.use(express.json());
const router = express.Router();


const PORT = process.env.PORT || "undefined";
const uri = process.env.CONNECTION_STRING || "undefined";
const database = 'subscriptions';
const collection = "subscriptions";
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

if (!PORT) {
    console.error("Critical Error: Missing PORT environment variable. Please set it.");
    process.exit(1);
}

await startConnection();


// get all subscriptions of a user
router.get('/user/:userID', async (req, res) => {
    userInformation(req, res, client, collection, db);
})


// create new subscription
router.post('/lectures', async (req, res) => {
    subscribeToLectures(req, res, client, collection, db);
})
// delete existing subscription
router.delete('/lectures/:userID', async (req, res) => {
    removeLecturesSubscription(req, res, client, collection, db);
})
// get all subscribers of lectures
router.get('/lectures/all', async (req, res) => {
    allLecturesSubscriptions(req, res, client, collection, db);
})


// create new subscription
router.post('/author', async (req, res) => {
    subscribeToAuthor(req, res, client, collection, db);
})
// delete existing subscription
router.delete('/author/:userID/:authorID', async (req, res) => {
    removeAuthorSubscription(req, res, client, collection, db);
})
// get all subscribers of author
router.get('/authors/all', async (req, res) => {
    allAuthorSubscriptions(req, res, client, collection, db);
})
// get all subscribers of an author
router.get('/author/:authorID', async (req, res) => {
    getAuthorSubcsriptions(req, res, client, collection, db)
})


router.get('/health', async (req, res) => {
    const uptime = Date.now() - start;
    try {
        await client.db('admin').command({ ping: 1 });
        return res.status(200).send({message:'p_db_subscriptions is healthy and connected to DB', uptime: uptime});
    } catch (error) {
        console.error('p_db_subscriptions health check failed:', error);
        return res.status(500).send('p_db_subscriptions is unhealthy');
    }
});

app.use('/', router);

app.listen(PORT, () => {
    console.log(`Database listening on ${PORT}`);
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
        console.log('Connected to subscriptions-database');
    }
    catch (err) {
        console.error(err);
    }
}