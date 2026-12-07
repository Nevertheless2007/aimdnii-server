import express from "express";
import { ANIMALS } from "./animals.js";

const app = express();
const PORT = 4000;

app.get("/", (req, res) => {
  res.send("🐾 Амьтдын server ажиллаж байна!");
});

app.get("/animals", (req, res) => {
  res.json(ANIMALS);
});
app.get("/count", (req, res) => {
  const count = res.json({ count: ANIMALS.length });
});

app.get("/random", (req, res) => {
  const randomIndex = Math.floor(Math.random() * ANIMALS.length);
  res.json(ANIMALS[randomIndex]);
});
app.get("/name", (req, res) => {
  const names = ANIMALS.map((animal) => animal.name);
  res.json(names);
});

app.listen(PORT, (error) => {
  if (error) throw error;
  console.log(`🐾 Server: http://localhost:${PORT}`);
});
