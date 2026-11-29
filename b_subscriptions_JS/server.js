import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import subRoutes from './src/routes.js';

dotenv.config();

const app = express();

// Set to "undefined" to hide default ports and trigger fail-safe
const PORT = process.env.SUBS_PORT || "undefined";
const environment = process.env.NODE_ENV || "development";

// Startup Fail-safe
if (PORT === "undefined") {
    console.error("Critical Error: Missing SUBS_PORT environment variable. Startup aborted.");
    process.exit(1);
}

app.use(express.json());
app.use(cookieParser());

if (environment === 'development') {
    app.use(cors({
        origin: 'http://localhost:5173',
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
        credentials: true,
    }));
}

app.use('/', subRoutes);

app.listen(PORT, () => {
    // Port number is not logged to keep it hidden in console
    console.log(`Subscriptions Service active [${environment}]`);
});
