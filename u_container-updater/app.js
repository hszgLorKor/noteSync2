// app.js
import 'dotenv/config';
import express from 'express';
import { spawn } from 'child_process'; // Use spawn for better control and security
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
app.use(express.json());

const port = process.env.PORT;
const token = process.env.TOKEN;
if (!port || !token) {
  process.exit(1);
}

// Get current directory for docker-compose command
const __filename = fileURLToPath(import.meta.url);
const scriptDir = path.dirname(__filename);

// Calculate the directory where docker-compose.yml is located.
// If docker-compose.yml is two directories UP from the script:
const dockerComposeCwd = path.join(scriptDir, '..', '..');

app.post('/', (req, res) => {
    if (req.body.token !== token) {
      return res.status(401).send({message:"Incorrect token"});
    }
    const containerName = req.body.containerName;

    console.log(`Received redeploy request for service: ${containerName}. Initiating Docker Compose.`);

    // Execute docker-compose command
    // docker-compose up -d --build --force-recreate <serviceName>
    const composeProcess = spawn('docker', ['compose', 'up', '-d', '--no-deps', '--build', '--force-recreate', containerName], {
        cwd: dockerComposeCwd, // IMPORTANT: Run docker-compose from the directory of your docker-compose.yml
        stdio: 'inherit' // Pipe stdout/stderr to this script's console
    });

    composeProcess.on('error', (err) => {
        console.error('Failed to start docker-compose command:', err);
        return res.status(500).send('Failed to start Docker Compose command');
    });

    composeProcess.on('close', (code) => {
        if (code === 0) {
            console.log(`Docker Compose redeploy for ${containerName} finished successfully.`);
            return res.status(200).send(`Redeploy of ${containerName} initiated successfully.`);
        } else {
            console.error(`Docker Compose redeploy for ${containerName} exited with code ${code}`);
            return res.status(500).send(`Docker Compose redeploy for ${containerName} failed.`);
        }
    });
});

app.listen(port, () => {
    console.log(`Host Redeploy Listener running on http://localhost:${port}`);
});
