import "dotenv/config";

import express from "express";

const app = express();

app.use(express.json());

import cors from "cors";
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

import session from "express-session";

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false }
}))

import usersRouter from "./routers/usersRouter.js";

app.use(usersRouter);

let files = [];

app.post("/api/hands", (req, res) => {
    extractHandInformation(req.body.hand);
    res.send({ data: files.length });
});

app.get("/api/hands", (req, res) => {
    res.send({ data: files });
});

function extractHandInformation(hand) {
    let info;
    let preflop;
    let flop;
    let turn;
    let river;
    let showdown;
    let summary;
    [info,hand] = hand.split("*** HOLE CARDS ***");
    if(hand.includes("*** FLOP ***")){
        [preflop, hand] = hand.split("*** FLOP ***");

        if(hand.includes("*** TURN ***")){
            [flop, hand] = hand.split("*** TURN ***");

            if(hand.includes("*** RIVER ***")) {
                [turn, hand] = hand.split("*** RIVER ***");

                if(hand.includes("*** SHOWDOWN ***")) {
                    [river, hand] = hand.split("*** SHOWDOWN ***");
                    [showdown, summary] = hand.split("*** SUMMARY ***");
                } else {
                    [river, summary] = hand.split("*** SUMMARY ***");
                }
            } else {
                [turn, summary] = hand.split("*** SUMMARY ***");
            }
        } else {
            [flop, summary] = hand.split("*** SUMMARY ***");
        }
    } else {
        [preflop, summary] = hand.split("*** SUMMARY ***");
    }

    let handObject = {
        info,
        preflop,
        flop,
        turn,
        river,
        showdown,
        summary,
    }

    console.log(handObject);

    // console.log("____Info____", info, "____PREFLOP_____", preflop, "____FLOP____", flop,
    //     "____TURN____", turn, "____RIVER____", river, "____SHOWDOWN____", showdown,
    //     "____SUMMARY____", summary,  
    // );
    files.push(handObject);
}

const PORT = 8080;

app.listen(PORT, () => {
    console.log("Server running on port:", PORT);
});