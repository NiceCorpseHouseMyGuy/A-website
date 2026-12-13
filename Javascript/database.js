//alert('Connected');

const path = require('path');
const sqlite3 = require('sqlite3').verbose();
let sql;

//absolute path
const dbPath = path.join(__dirname, 'furniture.sqlite');
console.log('Opening DB at:', dbPath);

//connect to database
const db = new sqlite3.Database(dbPath,sqlite3.OPEN_READWRITE,(err)=>{
    if (err) return console.error(err.message);
});

module.exports = db;

//create table

// sql = 'CREATE TABLE furniture(id INTEGER PRIMARY KEY, name, category, price, material, image, sellinglevel)';
// db.run(sql);

//drop table
// db.run("DROP TABLE furniture");

//insert data into table
// sql = 'INSERT INTO furniture(name, category, price, material, image, sellinglevel) VALUES (?,?,?,?,?,?)';
// db.run(sql, 
//     ["Regular Desk", "Tables", "500", "Wood", "../Assets/Images/RegularDesk.png", "1"],
//     (err) => {
//         if (err) return console.error(err.message)
//     }
// );
// db.run(sql, 
//     ["Upside Down Desk", "Tables", "5,000,000", "Polyester", "../Assets/Images/UpsideDownDesk.png", "1"],
//     (err) => {
//         if (err) return console.error(err.message)
//     }
// );
// db.run(sql, 
//     ["Regular Bed", "Beds", "500,000,000", "Bubble Wrap", "../Assets/Images/RegularBed.png", "1"],
//     (err) => {
//         if (err) return console.error(err.message)
//     }
// );

//update data
// sql = 'UPDATE furniture SET image = ? WHERE id =?';
// db.run(sql, ["../Assets/Images/ReversedChair.png", 7], (err) => {
//     if (err) return console.error(err.message)
// })

//delete data
// sql = 'DELETE FROM furniture WHERE id =?';
// db.run(sql, [3], (err) => {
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