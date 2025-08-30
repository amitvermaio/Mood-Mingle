import express from "express";
import "dotenv/config";
import songRouter from "./routes/song.route.js"
import cors from "cors";
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
    
const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// app.set("views", join(__dirname, "public"));

app.use('/api', songRouter)
// app.get("*", (req, res) => {
//   res.sendFile(join(__dirname, "public", "index.html"));
// });

export default app;