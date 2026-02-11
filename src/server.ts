import dotenv from "dotenv"
dotenv.config()

import express from 'express';
import cors from 'cors';

const app = express()
app.use(express.json());
app.use(cors(
    { origin: "*" }
));

import {connectDB} from "./config/DB.js";

await connectDB();

// if (process.env.NODE_ENV === 'development') {
//     console.log('Running in DEV mode');
// } else {
//     console.log('Running in PROD mode');
// }

app.listen(process.env.PORT, () => {
    console.log(`Server started on port ${process.env.PORT}`);
});