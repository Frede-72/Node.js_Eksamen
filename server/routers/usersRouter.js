import db from '../database/connections.js';
import { Router } from 'express';

const router = Router();

import { signUp, logIn } from '../util/passwordUtil.js';
import { sendMail } from '../util/nodeMailer.js';


router.post('/sign-up', async (req, res) => {
    if (req.session.user) {
        return res.status(400).send({ errorMessage: "Already logged in" });
    }
    const { email, password } = req.body || {};

    if (!email || !password) {
        return res.status(400).send({ errorMessage: "The key `email` and `password` must be defined in the body" });
    }

    if (!email.includes('@') || email.endsWith('@')){
        return res.status(400).send({ errorMessage: "Not a valid email" });
    }

    if (db.prepare(`SELECT email FROM users WHERE email = '${email}';`).get()) {
        return res.status(400).send({ errorMessage: "A user with this email already exists" });
    }

    try {
        const hashedPassword = await signUp(password);
        const result = db.prepare(`INSERT INTO users (email, user_password) VALUES (?, ?)`).run(email, hashedPassword);
        
        req.session.user = email;
        await sendMail(email);
        res.send({ data: result, user: email});
    } catch (error) {
        console.log(error);

        res.status(500).send({ errorMessage: "Error in creating a new user" });
    }
});

router.post('/log-in', async (req, res) => {
    if (req.session.user) {
        return res.status(400).send({ errorMessage: "Already logged in" });
    }
    const { email, password } = req.body || {};

    if (!email || !password) {
        return res.status(400).send({ errorMessage: "The key `email` and `password` must be defined in the body" });
    }

    if (!db.prepare(`SELECT email FROM users WHERE email = '${email}';`).get()) {
        return res.status(400).send({ errorMessage: "No user found with this email" });
    }

    try {
        const hashedPassword = await logIn(password, db.prepare(`SELECT user_password FROM users WHERE email = '${email}';`).get().user_password);
        if (hashedPassword) {
            req.session.user = email;
            res.send({ data: `logged into ${email}`, user: email });
        } else {
            return res.status(400).send({ errorMessage: "Wrong password" });
        }

    } catch (error) {
        console.log(error);

        res.status(500).send({ errorMessage: "Error logging in" });
    }

});

router.post('/log-out', (req, res) => {
    if (req.session.user) {
        req.session.destroy(() => {
            return res.send({ data: "Logged out"});
        })
    } else {
        res.send({ data: "Not logged in"});
    }
});

router.get('/user', (req, res) => {
    res.send({ data: req.session.user});
});


export default router;