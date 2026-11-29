
import express from 'express';
import { spawn } from 'child_process';
import axios from 'axios';

const port = process.env.PORT;
const secret = process.env.GIT_SECRET;
const internal_secret = process.env.INTERNAL_SECRET;
const updater_port = process.env.UPDATER_PORT;
const updater_IP = process.env.UPDATER_IP;
const start = Date.now();

if (!port || !secret || !internal_secret || !updater_port || !updater_IP) {
    console.error("Critical Error: Missing environment variable. Please set it.");
    // Log which specific variable is missing for easier debugging
    if (!port) console.error("Missing PORT");
    if (!secret) console.error("Missing GIT_SECRET");
    if (!internal_secret) console.error("Missing INTERNAL_SECRET");
    if (!updater_port) console.error("Missing UPDATER_PORT");
    if (!updater_IP) console.error("Missing UPDATER_IP");
    process.exit(1);
}
const repoConfig = {
    // Webhook itself
    "u_github-webhook": { dir: "/src/utils/u_github-webhook", container: "github-webhook" },
    
    // Example Backend services (update these to match your actual repo names)
    "b_auth":      { dir: "/src/backend/b_auth",      container: "b_auth" },
    "b_lectures":  { dir: "/src/backend/b_lectures",  container: "b_lectures" },
    "b_notes_JS":     { dir: "/src/backend/b_notes_JS",     container: "b_notes" },
    "b_subscriptions_JS":     { dir: "/src/backend/b_subscriptions_JS",     container: "b_subscriptions" },
    "b_token":     { dir: "/src/backend/b_token",     container: "b_token" },
    "b_notifications": { dir: "/src/backend/b_notifications", container: "b_notifications" },
    "b_users": { dir: "/src/backend/b_users", container: "b_users" },
    "b_access": { dir: "/src/backend/b_access", container: "b_access" },
    "b_blueprint-component": { dir: "/src/backend/b_blueprint-component", container: "blueprint-component" },
    
    // Frontend
    "f_SPA":  { dir: "/src/d3-frontend/f_SPA",          container: "f_spa" },
    
    // database
    "p_db_users": { dir: "/src/database/p_db_users", container: "db_users" },
    "p_db_subscriptions": { dir: "/src/database/p_db_subscriptions", container: "db_subscriptions" },
    "p_db_files": { dir: "/src/database/p_db_files", container: "db_files" },
    "p_db_lectures": { dir: "/src/database/p_db_lectures", container: "db_lectures" }
};

const app = express();
app.use(express.json());
const router = express.Router();

router.post('/', async (req, res) => {
    const payload = req.body;

    // 1. Verify it's the main branch
    if (payload.ref !== "refs/heads/main") {
        return res.status(200).send({ message: "Not a main branch update" });
    }

    // 2. Identify which repository was updated
    const repository = payload.repository.name;
    const config = repoConfig[repository];

    if (!config) {
        console.log(`No config found for repo: ${repository}`);
        return res.status(200).send({ message: "Repository not configured" });
    }

    // 3. Respond to GitHub immediately
    res.status(200).send({ message: `Update started for ${repository}` });

    // 4. Perform Git Pull and Update Signal
    try {
        console.log(`>>> Starting update for: ${repository}`);
        await gitPull(config.dir);
        await updateCall(config.container);
    } catch (err) {
        console.error(`!!! Update failed for ${repository}:`, err.message);
    }
});

// ping check
router.get('/ping', (req, res) => {
    console.log("github-webhook received a ping");
    return res.status(200).send('Pong!');
});

router.get('/health', async (req, res) => {
    const uptime = Date.now() - start;
    try {
        return res.status(200).send({message: 'webhook is healthy.', uptime: uptime});
    } catch (error) {
        console.error('webhook health check failed:', error);
        return res.status(500).send('webhook is unhealthy');
    }
});

app.use('/', router);

app.listen(port, () => {
    console.log(`Github-webhook running on port ${port}`);
});

function gitPull(directory) {
    return new Promise((resolve, reject) => {
        console.log(`Running git pull in: ${directory}`);
        const child = spawn('/usr/bin/git', ['pull'], { 
            cwd: directory,
            stdio: 'inherit',
            env: process.env
        });

        child.on('error', (err) => reject(err));
        child.on('close', (code) => {
            if (code === 0) resolve();
            else reject(new Error(`Git pull failed with code ${code}`));
        });
    });
}

async function updateCall(containerName) {
    axios.post(`${updater_IP}:${updater_port}`, {
        token: internal_secret,
        containerName: containerName
    }).then((response) => {
        console.log(containerName + " updated");
    }).catch((err) => {
        console.log(err);
    });
}
