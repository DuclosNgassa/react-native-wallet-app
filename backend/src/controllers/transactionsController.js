import { sql } from "../config/db.js";

export async function createTransaction(req, res) {
    try {
        const { title, amount, category, user_id, } = req.body;
        console.log("Body:", req.body)
        if (!title) {
            return res.status(400).json({ message: "title is required" })
        }
        if (!amount) {
            return res.status(400).json({ message: "amount is required" })
        }
        if (!category) {
            return res.status(400).json({ message: "category is required" })
        }
        if (!user_id) {
            return res.status(400).json({ message: "user_id is required" })
        }
        const transactions = await sql`
            INSERT INTO transactions(user_id, title, amount, category) 
            VALUES(${user_id}, ${title}, ${amount}, ${category})
            RETURNING *
            `
        res.status(201).json(transactions[0]);
    } catch (error) {

    }
}

export async function getTransactionByUserId(req, res) {
    try {
        const { userId } = req.params;

        const response = await sql`SELECT * FROM transactions WHERE user_id=${userId} ORDER BY created_at DESC`

        res.status(200).json(response);

    } catch (error) {
        console.log("Error getting the transactions", error);
        res.status(500).json({ message: "Internal server error" });
    }
}

export async function getSummaryByUserId(req, res) {
    try {

        const { userId } = req.params;

        const balanceResult = await sql`
                SELECT COALESCE(SUM(amount), 0) as balance 
                FROM transactions 
                WHERE user_id=${userId}`
        const incomeResult = await sql`
                SELECT COALESCE(SUM(amount), 0) as income 
                FROM transactions 
                WHERE user_id=${userId} AND amount > 0`
        const expensesResult = await sql`
                SELECT COALESCE(SUM(amount), 0) as expenses 
                FROM transactions 
                WHERE user_id=${userId} AND amount < 0`

        res.status(200).json({
            balance: balanceResult[0].balance,
            income: incomeResult[0].income,
            expenses: expensesResult[0].expenses,
        });

    } catch (error) {
        console.log("Error getting the transactions", error);
        res.status(500).json({ message: "Internal server error" });
    }
}

export async function deleteTransactionById(req, res) {
    try {
        const { id } = req.params;

        if (isNaN(parseInt(id))) {
            res.status(400).json({ message: `The given id:${id} must be a number. Please correct it and send the request again.` });
        }
        const result = await sql`
                DELETE FROM transactions WHERE id=${id}
                RETURNING *
            `

        if (result.length === 0) {
            res.status(404).json({ message: `Transaction with id=${id} not found` })
        }
        res.status(201).json({ message: `Transaction with id=${id} deleted successfully` });

    } catch (error) {
        console.log("Error deletting the transactions", error);
        res.status(500).json({ message: "Internal server error" });
    }
}
