// b_notes_JS/app.js (Your main Express app file)

import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import noteRoutes from './src/routes.js'; // Assuming routes.js is in 'src/' relative to app.js

dotenv.config();

const app = express();
const PORT = process.env.PORT;

app.use(express.json());
app.use(cookieParser());

app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    credentials: true,
}));

app.use('/', noteRoutes); // This will now handle all routes including /download

app.listen(PORT, () => {
    console.log(`Notes service on port ${PORT}`);
});
