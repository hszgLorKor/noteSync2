
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import accessHandler from "./routes/GET.js";
import healthHandler from "./routes/healthchecks/GET.js";

const port = process.env.PORT || "undefined";
const tokenPort = process.env.TOKEN_PORT || "undefined";
const environment = process.env.NODE_ENV || "development";
const components = [
    ['b_notifications', process.env.NOTIFICATIONS],
    ['p_db_files', process.env.FILES_DB],
    ['b_users', process.env.USERS],
    ['p_db_subscriptions', process.env.SUBSCRIPTIONS_DB],
    ['b_token', process.env.TOKEN_PORT],
    ['p_db_lectures', process.env.LECTURES_DB],
    ['p_db_users', process.env.USERS_DB],
    ['b_subscriptions', process.env.SUBSCRIPTIONS],
    ['b_auth', process.env.AUTH],
    ['b_lectures', process.env.LECTURES],
    ['u_github-webhook', process.env.WEBHOOK],
    ['b_notes', process.env.NOTES]
]
const start = Date.now();

if (port === "undefined") {
    console.error("Critical Error: Missing PORT environment variable. Please set it.");
    process.exit(1);
}
if (tokenPort === "undefined") {
    console.error("Critical Error: Missing tokenPort environment variable. Please set it.");
    process.exit(1);
}

const app = express();
app.use(express.json());
app.use(cookieParser());
const router = express.Router();

if (environment === 'development') {
    app.use(cors({
        origin: 'http://localhost:5173', // Allow requests from your frontend
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'], // Specify allowed methods
        credentials: true, // Allow cookies to be sent
    }));
}

router.get('/health', async (req, res) => {
    const uptime = Date.now() - start;
    try {
        return res.status(200).send({message:'access is healthy.', uptime: uptime});
    } catch (error) {
        console.error('access health check failed:', error);
        return res.status(500).send('access is unhealthy');
    }
});

// ask if user has permission to access page
router.get('/:page', async (req, res) => {
    accessHandler(req, res, tokenPort);
});
router.get('/health/check', async (req, res) => {
    healthHandler(req, res, components);
});

app.use('/', router);

//TOKENS ROUTE
app.listen(port, () => {
    console.log(`access-backend running on port ${port}`);
});