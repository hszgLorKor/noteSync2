import express from 'express';
import { rateLimit } from 'express-rate-limit';
import cookieParser from 'cookie-parser'
import cors from 'cors';

import nextHandler from './routes/next/GET.js';
import addHandler from './routes/add/POST.js';
import editHandler from './routes/edit/PUT.js';

const app = express();

// ENV
const PORT = process.env.PORT || "undefined";
const TOKEN_URL = process.env.TOKEN_URL || "undefined";
const LECTURES_DB_URL = process.env.LECTURES_DB_URL || "undefined";
const NOTIFICATIONS_URL = process.env.NOTIFICATIONS_URL || "undefined";
const SUBSCRIPTIONS = process.env.SUBSCRIPTIONS_URL || "undefined";
const environment = process.env.NODE_ENV || "development";
const start = Date.now();

// ENV CHECK 
if (PORT === "undefined") {
    console.error("Critical Error: Missing PORT environment variable.");
    process.exit(1);
}

if (TOKEN_URL === "undefined") {
    console.error("Critical Error: Missing TOKEN_URL environment variable.");
    process.exit(1);
}

if (LECTURES_DB_URL === "undefined") {
    console.error("Critical Error: Missing LECTURES_DB_URL environment variable.");
    process.exit(1);
}

if (NOTIFICATIONS_URL === "undefined") {
    console.error("Critical Error: Missing NOTIFICATIONS_URL environment variable.");
    process.exit(1);

}
if (SUBSCRIPTIONS === "undefined") {
    console.error("Critical Error: Missing SUBSCRIPTIONS_URL environment variable.");
    process.exit(1);
}

// RATE LIMIT 
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: 'draft-8',
    legacyHeaders: false
});

app.use(express.json());
app.use(cookieParser());
app.use(limiter);

if (environment === 'development') {
    app.use(cors({
        origin: 'http://localhost:5173',
        methods: ['GET', 'POST', 'PUT'],
        credentials: true,
    }));
}

// ROUTER 
const router = express.Router();

// ROUTES
router.get('/next/:count', async (req, res) => {
    nextHandler(req, res, TOKEN_URL, LECTURES_DB_URL, NOTIFICATIONS_URL);
});

router.post('/add', async (req, res) => {
    addHandler(req, res, TOKEN_URL, LECTURES_DB_URL, NOTIFICATIONS_URL, SUBSCRIPTIONS);
});

router.put('/edit', async (req, res) => {
    editHandler(req, res, TOKEN_URL, LECTURES_DB_URL, NOTIFICATIONS_URL, SUBSCRIPTIONS);
});

router.get('/health', async (req, res) => {
    const uptime = Date.now() - start;
    try {
        return res.status(200).send({message: 'b_lectures is healthy.', uptime: uptime});
    } catch (error) {
        console.error('b_lectures health check failed:', error);
        return res.status(500).send('b_lectures is unhealthy');
    }
});

app.use('/', router);

// START
app.listen(PORT, () => {
    console.log(`Lectures service running on port ${PORT}`);
});
