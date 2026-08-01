// ObjectId is used specifically by the updateLoanCalculation function
const { ObjectId } = require("mongodb");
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

const updateLoanCalculation = async (req, res) => {
    try {
        const id = req.params.id;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({ error: "INVALID ID!!" });
        }

        const collection = db.collection("records");

        const existingDocument = await collection.findOne({
            _id: new ObjectId(id)
        });

        if (!existingDocument) {
            return res.status(404).json({ error: "Loan Calculation NOT FOUND!!" });
        }

        const mergedInput = {
            loanAmount: req.body.loanAmount ?? existingDocument.loanAmount,
            annualRate: req.body.annualRate ?? existingDocument.annualRate,
            loanTerm: req.body.loanTerm ?? existingDocument.loanTerm,
            termUnit: req.body.termUnit ?? existingDocument.termUnit
        };

        const updatedLoanData = buildLoanCalculationDocument(mergedInput);

        const result = await collection.findOneAndUpdate(
            { _id: new ObjectId(id) },
            {
                $set: {
                    ...updatedLoanData,
                    updatedAt: new Date()
                }
            },
            { returnDocument: "after" }
        );

        return res.status(200).json(result);
    } catch (err) {
        console.errror(err);
        return res.status(500).send("UPDATE ERROR!!");
    }
};

module.exports = { createLoanCalculation, updateLoanCalculation };