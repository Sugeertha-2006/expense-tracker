
import { useState, useEffect } from 'react'
import './App.css'
import { Calculate } from './Calculate'

function App() {
  const [title, setTitle] = useState("")
  const [amount, setAmount] = useState("")
  const [date, setDate] = useState("")
  const [category, setCategory] = useState("")
  const [expenses, setExpenses] = useState([])
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

const API_URL = "https://expense-tracker-tqql.onrender.com/api/expenses"

  // Load expenses from MongoDB
  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        const response = await fetch(API_URL)

        if (!response.ok) {
          throw new Error("Could not load expenses")
        }

        const data = await response.json()
        setExpenses(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchExpenses()
  }, [])

  // Add expense to MongoDB
  const addexpense = async () => {
    if (!title.trim() || !amount || Number(amount) <= 0 || !date || !category) {
      alert("Please fill all expense details correctly!")
      return
    }

    const newExpense = {
      title: title.trim(),
      amount: Number(amount),
      date,
      category
    }

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(newExpense)
      })

      if (!response.ok) {
        throw new Error("Failed to save expense")
      }

      const savedExpense = await response.json()

      setExpenses(prev => [...prev, savedExpense])

      setTitle("")
      setAmount("")
      setDate("")
      setCategory("")
      setError("")
    } catch (err) {
      setError(err.message)
      alert(err.message)
    }
  }

  const filteredExpense = selectedCategory === "All"
    ? expenses
    : expenses.filter(item => item.category === selectedCategory)

  const total = Calculate(filteredExpense)

  return (
    <div className='page'>
      <h1>₹Expense Tracker</h1>

      <h2>Expense Entry Form</h2>

      <form onSubmit={(e) => e.preventDefault()}>
        <label>Expense Name:</label>
        <input
          placeholder='Expense name'
          value={title}
          type='text'
          onChange={(e) => setTitle(e.target.value)}
        />

        <label>Amount (Rs.)</label>
        <input
          placeholder='Enter amount'
          value={amount}
          type="number"
          min="0.01"
          onChange={(e) => setAmount(e.target.value)}
        />

        <label>Date:</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <label>Category:</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Select Category</option>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Dairy products">Dairy products</option>
          <option value="Shopping">Shopping</option>
          <option value="Others">Others</option>
        </select>

        <center>
          <button type="button" onClick={addexpense}>
            + ADD EXPENSE
          </button>
        </center>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <center>
        <div className='total'>
          <h2>Total Spent = ₹{total} 💸</h2>
        </div>
      </center>

      <div className='all'>
        <br />
        <hr />
        <h2>All Expenses</h2>

        <label>Filter:</label>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Dairy products">Dairy products</option>
          <option value="Shopping">Shopping</option>
          <option value="Others">Others</option>
        </select>

        {loading ? (
          <p>Loading expenses...</p>
        ) : filteredExpense.length === 0 ? (
          <p>No expenses found.</p>
        ) : (
          filteredExpense.map((exp) => (
            <div className='head' key={exp._id}>
              <h3>💰 {exp.title} - ₹{exp.amount}</h3>
              <p>{exp.date} - {exp.category}</p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default App
