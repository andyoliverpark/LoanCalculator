import express from "express";

// CONNECT to Database using JS File
import db from "../db/connection.js"; 

// CONVERT id from String TYPE to ObjectId TYPE
import { ObjectId } from "mongodb"; 

/** --- START ROUTES --- */

// CALL Express Router (REQUIRED)
const router = express.Router(); 
// CALL Loan Calculation Controller (REQUIRED)
const { createLoanCalculation, updateLoanCalculation } = require("../controllers/LoanCalcController");

// GET ALL RECORD(S)
router.get("/", async (req, res) => {
    let collection = await db.collection("records");
    let results = await collection.find({}).toArray();
    // Status 200 - OK
    res.send(results).status(200); 
});

// GET SINGLE RECORD
router.get("/:id", async (req, res) => {
    let collection = await db.collection("records");
    // VAR query hold single object by ID 
    let query = { _id: new ObjectId(req.params.id) };
    let result = await collection.findOne(query); 
    // Status 404 - BAD
    if (!result) res.send("NOT FOUND!!").status(404);
    else res.send(result).status(200)
});

// CREATE NEW SINGLE RECORD
router.post("/", createLoanCalculation);

// UPDATE SINGLE RECORD by ID 
router.patch("/:id", updateLoanCalculation);

// DELETE SINGLE RECORD by ID 
router.delete("/:id", async (req, res) => {
    try {
        const query = { _id: new ObjectId(req.params.id) };

        const collection = db.collection("records");
        let result = await collection.deleteOne(query);
        res.send(result).status(200); 
    } catch (err) {
        console.error(err);
        res.status(500).send("DELETION ERROR!!");
    }
})

/** --- END ROUTES --- */

export default router; 