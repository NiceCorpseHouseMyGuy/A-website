const path = require('path');
const sqlite3 = require('sqlite3').verbose();
let sql;

//absolute path
const dbPath = path.join(__dirname, 'test.sqlite');
console.log('Opening DB at:', dbPath);

//connect to database
const db = new sqlite3.Database(dbPath,sqlite3.OPEN_READWRITE,(err)=>{
    if (err) return console.error(err.message);
});

//create table

// sql = 'CREATE TABLE furniture(id INTEGER PRIMARY KEY, name, category, price, material)';
// db.run(sql);

//drop table
// db.run("DROP TABLE furniture")

//insert data into table
sql = 'INSERT INTO furniture(name, category, price, material) VALUES (?,?,?,?)';
db.run(sql, 
    ["Upside Down Couch", "Couches", "5,000,000", "Polyester"],
    (err) => {
        if (err) return console.error(err.message)
    }
);

//update data
// sql = 'UPDATE furniture SET first_name = ? WHERE id =?';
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
//     rows.forEach((rows) => {
//         console.log(rows);
//     });
// });