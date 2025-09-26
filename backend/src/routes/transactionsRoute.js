import express from "express"
import { createTransaction, getTransactionByUserId, getSummaryByUserId, deleteTransactionById } from "../controllers/transactionsController.js"

const router = express.Router();

router.post("/", createTransaction);

router.get("/:userId", getTransactionByUserId);

router.get("/summary/:userId", getSummaryByUserId);

router.delete("/:id", deleteTransactionById);

export default router;
