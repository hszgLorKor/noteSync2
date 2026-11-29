
import tokenRefresh from "./routes/PUT.js";
import tokenGenerator from "./routes/POST.js";
import authenticateJWT from "./routes/permissionLevel/POST.js";
import searchUser from "./routes/user/GET.js";

import express from 'express';
import cookieParser from 'cookie-parser';

const port = process.env.PORT || "undefined";
const secret = process.env.JWT_SECRET || "undefined";
const start = Date.now();

if (port === "undefined") {
    console.error("Critical Error: Missing PORT environment variable. Please set it.");
    process.exit(1);
}
if (secret=== "undefined") {
    console.error("Critical Error: Missing secret environment variable. Please set it.");
    process.exit(1);
}

const app = express();
app.use(express.json());
app.use(cookieParser());
const router = express.Router();


//TOKEN UPDATE
router.put('/', async (req, res) => {
    tokenRefresh(req, res, secret);
});

//TOKEN GENERATE
router.post('/', async (req, res) => {
    tokenGenerator(req, res, secret);
})

//checks if user is matches permissionLevel
router.post('/permissionLevel', async (req, res) => {
    authenticateJWT(req, res, secret);
});

//gets username
router.get('/user/:token', async (req, res) => {
    searchUser(req, res, secret);
});


router.get('/health', async (req, res) => {
    const uptime = Date.now() - start;
    try {
        return res.status(200).send({message:'token is healthy', uptime: uptime});
    } catch (error) {
        console.error('token health check failed:', error);
        return res.status(500).send('token is unhealthy');
    }
});


app.use('/', router);

//TOKENS ROUTE
app.listen(port, () => {
    console.log(`Token-backend running on port ${port}`);
});