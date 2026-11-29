
import express from 'express';
import { rateLimit } from 'express-rate-limit'
import cookieParser from 'cookie-parser'
import cors from 'cors';

import logoutHandler from "./routes/DELETE.js";
import tokenUpdateHandler from "./routes/token/PUT.js";
import loginHandler from "./routes/POST.js";

const port = process.env.PORT || "undefined";
const usersDB = process.env.USERS_DB_PORT || "undefined";
const tokenPort = process.env.TOKEN_PORT || "undefined";
const environment = process.env.NODE_ENV || "development";
const start = Date.now();

if (port === "undefined") {
    console.error("Critical Error: Missing PORT environment variable. Please set it.");
    process.exit(1);
}
if (usersDB=== "undefined") {
    console.error("Critical Error: Missing usersDB port environment variable. Please set it.");
    process.exit(1);
}
if (tokenPort === "undefined") {
    console.error("Critical Error: Missing tokenPort environment variable. Please set it.");
    process.exit(1);
}

const limiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 10,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    ipv6Subnet: 56,
})

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(limiter);
const router = express.Router();

if (environment === 'development') {
    app.use(cors({
        origin: 'http://localhost:5173',
        methods: ['POST', 'PUT', 'DELETE'],
        credentials: true,
    }));
}


// login user
router.post('/', async (req, res) => {
    loginHandler(req, res, usersDB, tokenPort);
});
// logout user
router.delete('/', async (req, res) => {
    logoutHandler(req, res);
})
// refresh token
router.put('/token', async (req, res) => {
    tokenUpdateHandler(req, res, usersDB, tokenPort);
})

router.get('/health', async (req, res) => {
    const uptime = Date.now() - start;
    try {
        return res.status(200).send({message:'Auth is healthy.', uptime: uptime});
    } catch (error) {
        console.error('Auth health check failed:', error);
        return res.status(500).send('Auth is unhealthy');
    }
});

app.use('/', router);

app.listen(port, () => {
    console.log(`auth-backend running on port ${port}`);
});