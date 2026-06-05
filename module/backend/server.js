const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
app.use(cors());
app.use(express.json());

const db = new Pool({
    user: "postgres",
    password: "1234",
    host: "localhost",
    port: 5432,
    database: "postgres"
});

app.post("/register", async (req, res) => {
    const { name, email, password } = req.body;

    const check = await db.query("SELECT * FROM users WHERE email = $1", [email]);
    if (check.rows.length > 0) return res.json({ status: "exists" });

    const newUser = await db.query(
        "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email",
        [name, email, password]
    );

    res.json({ status: "success", user: newUser.rows[0] });
});

app.post("/login", async (req, res) => {
    const { email, password } = req.body;

    const user = await db.query(
        "SELECT id, name, email FROM users WHERE email = $1 AND password = $2",
        [email, password]
    );

    if (user.rows.length === 0) return res.json({ status: "error" });

    res.json({ status: "success", user: user.rows[0] });
});

app.get("/articles", async (req, res) => {
    const articles = await db.query("SELECT * FROM articles");
    res.json(articles.rows);
});

app.post("/articles", async (req, res) => {
    const { user_id, title, content } = req.body;

    const newArticle = await db.query(
        "INSERT INTO articles (user_id, title, content) VALUES ($1, $2, $3) RETURNING *",
        [user_id, title, content]
    );

    res.json({ status: "success", article: newArticle.rows[0] });
});

app.listen(3001, () => {
    console.log("Backend started on 3001");
});