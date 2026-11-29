
import express from 'express';
import {MongoClient} from 'mongodb';
import loginHandler from "./routes/login/POST.js";
import registerHandler from "./routes/register/POST.js";
import changeUsernameHandler from "./routes/change/username/PUT.js";
import changeEmailHandler from "./routes/change/email/PUT.js";
import changePasswordHandler from "./routes/change/password/PUT.js";
import permissionLevelHandler from "./routes/permission-level/GET.js";
import userHandler from "./routes/user/GET.js";
import userInformation from "./routes/user/POST.js";
import deleteHandler from "./routes/delete/DELETE.js";
import allUsersInformation from "./routes/all/GET.js";
import changePermissionHandler from "./routes/change/permissionLevel/PUT.js";

const app = express();
app.use(express.json());
const router = express.Router();

const PORT = process.env.PORT || "undefined";
const uri = process.env.CONNECTION_STRING || "undefined";
const database = 'users';
const collection = "users";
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

// login request
router.post('/login', async (req, res) => {
    loginHandler(req, res, client, collection, db);
})


// register a new user
router.post('/register', async (req, res) => {
    registerHandler(req, res, client, collection, db);
})
// delete a new user
router.delete('/delete/:username', async (req, res) => {
    deleteHandler(req, res, client, collection, db);
})


// change username
router.put('/change/username', async (req, res) => {
    changeUsernameHandler(req, res, client, collection, db);
})
// change email
router.put('/change/email', async (req, res) => {
    changeEmailHandler(req, res, client, collection, db);
})
// change password
router.put('/change/password', async (req, res) => {
    changePasswordHandler(req, res, client, collection, db);
})
// change permission level
router.put('/change/permissionLevel', async (req, res) => {
    changePermissionHandler(req, res, client, collection, db);
})


// request permission level
router.get('/permission-level/:username', async (req, res) => {
    permissionLevelHandler(req, res, client, collection, db);
})
// request permission level
router.get('/permission-level', async (req, res) => {
    return res.status(404).send({ message: "Please use /permission-level/:username to find user" });
})
// get username by email
router.get('/user/:email', async (req, res) => {
    userHandler(req, res, client, collection, db);
})
// get userinformation via email, username or id
router.post('/user', async (req, res) => {
    userInformation(req, res, client, collection, db);
})
// get userinformation of all users
router.get('/all', async (req, res) => {
    allUsersInformation(req, res, client, collection, db);
})


router.get('/health', async (req, res) => {
    const uptime = Date.now() - start;
    try {
        await client.db('admin').command({ ping: 1 });
        return res.status(200).send({message:'p_db_users is healthy and connected to DB', uptime: uptime});
    } catch (error) {
        console.error('p_db_users health check failed:', error);
        return res.status(500).send('p_db_users is unhealthy');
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
        console.log('Connected to users-database');
    }
    catch (err) {
        console.error(err);
    }
}