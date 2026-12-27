
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { MongoClient } from "mongodb";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

const client = new MongoClient(process.env.MONGO_URI);

let expensesCollection;

// Test backend
app.get("/", (req, res) => {
  res.send("Expense Tracker Backend is Running!");
});

// Get all expenses
app.get("/api/expenses", async (req, res) => {
  try {
    const expenses = await expensesCollection
      .find({})
      .sort({ _id: -1 })
      .toArray();

    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch expenses" });
  }
});

// Add a new expense
app.post("/api/expenses", async (req, res) => {
  try {
    const { title, amount, date, category } = req.body;

    if (
      !title?.trim() ||
      !Number.isFinite(Number(amount)) ||
      Number(amount) <= 0 ||
      !date ||
      !category
    ) {
      return res.status(400).json({
        message: "Please provide valid expense details"
      });
    }

    const newExpense = {
      title: title.trim(),
      amount: Number(amount),
      date,
      category
    };

    const result = await expensesCollection.insertOne(newExpense);

    res.status(201).json({
      _id: result.insertedId,
      ...newExpense
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to add expense" });
  }
});

// Connect database and start server
async function startServer() {
  try {
    await client.connect();

    const database = client.db("expense_tracker");
    expensesCollection = database.collection("expenses");

    console.log("MongoDB Connected Successfully!");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }
}

startServer();
