//alert('Connected');

const path = require('path');
const sqlite3 = require('sqlite3').verbose();
let sql;

const express = require("express");
const app = express();

app.listen(3000, () => {
    console.log("Working.")
});

app.use(express.static(path.join(__dirname, "..")));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../MainPage/main.html'));
})

//absolute path
const dbPath = path.join(__dirname, 'furniture.sqlite');
console.log('Opening DB at:', dbPath);

//connect to database
const db = new sqlite3.Database(dbPath,sqlite3.OPEN_READWRITE,(err)=>{
    if (err) return console.error(err.message);
});

//create table

// sql = 'CREATE TABLE furniture(id INTEGER PRIMARY KEY, name, category, price, material, sellinglevel)';
// db.run(sql);

//drop table
//db.run("DROP TABLE furniture");

//insert data into table
// sql = 'INSERT INTO furniture(name, category, price, material, sellinglevel) VALUES (?,?,?,?,?)';
// db.run(sql, 
//     ["Upside Down Couch", "Couches", "5,000,000", "Polyester", "1"],
//     (err) => {
//         if (err) return console.error(err.message)
//     }
// );

//update data
// sql = 'UPDATE furniture SET name = ? WHERE id =?';
// db.run(sql, ["Double Couch", 1], (err) => {
//     if (err) return console.error(err.message)
// })

//delete data
// sql = 'DELETE FROM furniture WHERE id =?';
// db.run(sql, [1], (err) => {
//     if (err) return console.error(err.message)
// })

//query data
// sql = 'SELECT * FROM furniture';
// db.all(sql, [], (err, rows) => {
//     if (err) return console.error(err.message);

//     //convert data to JSON
//     const jsonData = JSON.stringify(rows, null, 2);

//     console.log(jsonData)
// });

//query data 2
app.get("/furniture", (req, res) => {
    db.get(
    "SELECT * FROM furniture WHERE id = 1",
    (err, row) => {
        if (err) {
            console.error(err);
            return;
        }

        res.json(row);
        //console.log(row.material)
    }
);
});