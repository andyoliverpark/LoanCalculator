const { buildLoanCalculationDocument } = require("../services/LoanCalcService");
const db = require("../db/connection"); 

const createLoanCalculation = async (req, res) => {
    try {
        const document = buildLoanCalculationDocument(req.body);

        const collection = db.collection("records");
        const result = await collection.insertOne(document); 

        return res.status(201).json({
            insertedId: result.insertedId,
            document
        });
    } catch (err) {
        console.error(err);
        return res.status(500).send("ADDITION ERROR!!")
    }
};

module.exports = { createLoanCalculation };