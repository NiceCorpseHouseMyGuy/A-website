//alert('Connected');

const path = require('path');

const express = require("express");
const app = express();

const db = require("./database");

const furnitureRoutes = require("./routes/furniture");

app.use(express.static(path.join(__dirname, "..")));

app.use("/furniture", furnitureRoutes);

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../MainPage/main.html'));
});

app.listen(3000, () => {
    console.log("Working. Server running at http://localhost:3000")
});