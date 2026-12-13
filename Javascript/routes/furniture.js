const express = require("express");
const router = express.Router();
const db = require("../database")

module.exports = router;

router.get("/", (req, res) => {
        db.all(
        "SELECT * FROM furniture",
        (err, row) => {
            if (err) {
                console.error(err);
                return;
            }

            res.json(row);
            //console.log(row.material)
    });
});

router.get("/:id", (req, res) => {
        db.run(
        'UPDATE furniture SET sellinglevel = sellinglevel + 1 WHERE id =?',
        [req.params.id],
        (err, row) => {
            if (err) {
                console.error(err);
                return;
            }
        });

        db.get(
        "SELECT * FROM furniture WHERE id = ?",
        [req.params.id],
        (err, row) => {
            if (err) {
                console.error(err);
                return;
            }

            res.json(row);
            //console.log(row.material)
    });
});