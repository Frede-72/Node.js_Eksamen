import express from "express";

const app = express();

app.use(express.json());

import cors from "cors";
app.use(cors({
    origin: "http://localhost:5173"
}));

let files = [];

app.post("/api/hands", (req, res) => {
    files.push(req.body.hand);
    res.send({ data: files.length });
});

app.get("/api/hands", (req, res) => {
    res.send({ data: files });
});


const PORT = 8080;

app.listen(PORT, () => {
    console.log("Server running on port:", PORT);
});