const express = require("express");
const { MongoClient } = require("mongodb");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const uri = "mongodb+srv://wissal10:wissal10@cluster0.ltlu8vf.mongodb.net";
const client = new MongoClient(uri);

let db;

async function connect() {
  await client.connect();
  db = client.db("mangaDB");
  console.log("Connected to MongoDB");
}
connect();

// test route
app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

