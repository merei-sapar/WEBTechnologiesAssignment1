import express, { urlencoded } from "express";
const express = require('express');
const app = express();

import headersVerificationMiddleware from "./middleware";
app.use(headersVerificationMiddleware);

app.get("/", (req, res) => {
    res.send("Home Page");
});

app.get("/users", (req, res) => {
    res.send("Users Page");
});

app.listen(3000, () => console.log(`Server is started at port 3000`));

app.use(urlencoded({ extended: true }));

app.post('/contact', (req, res) => {
    const contactDetails = req.body;
    console.log('Form submission received:', contactDetails);
    res.send('Thank you for your message!');
});