const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

//POST /api/posts content, author and optional tags
//generate unique postId Date.now()
//set createdAt to current timestamp and likes to 0
//set status to published
//store new post in data/posts.json
app.post("/api/posts", (req, res) => {
    const{content, author, tags} = req.body;
    const postId = Date.now();
    const createdAt = Date.now();
    const likes = 0;
    const status = "published";
    res.send({postId, content, author, tags, createdAt, likes, status});
});

//GET /api/posts
//return all posts from data/posts.json
app.get("/api/posts", (req, res) => {
    res.send({posts});
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

app.get("/", (req, res) => {
    res.send("Hello World!");
});