import { useState } from 'react'
import './App.css'
import { Calculate} from './Calculate'

function App()
{ 
    const [title, setTitle] = useState("")
    const [amount, setAmount] = useState("")
    const [date, setDate] = useState("")
    const[category, setCategory]=useState("")
    const[expenses,setExpenses]=useState([])
    const[selectedCategory,setSelectedCategory]=useState("All")   
    const total=Calculate(expenses) 

    const addexpense=()=>
     { 
      const newExpense={
        title:title,
        amount:Number(amount),
        date:date,
        category:category
      }
      setExpenses([...expenses,newExpense])
      setTitle("");
      setAmount("");
      setDate("");
      setCategory("");
    }
     

    const filteredExpense = selectedCategory==="All" 
    ? expenses 
    :expenses.filter((item)=>item.category===selectedCategory)

return(
  <div className='page'>
    <h1> ₹Expense  Tracker </h1>
    <h2>Expense Entry Form</h2>
    <form>
      <label>Expense Name:</label><input placeholder='expense name' value={title} type='text' onChange={(e)=>setTitle(e.target.value)}></input>
      <label> Amount(Rs.)</label><input placeholder='Enter amount' value={amount} type="number" onChange={(e)=>setAmount(e.target.value)}></input>
      <label> Date:</label><input type="date" value={date} onChange={(e)=>setDate(e.target.value)}></input>
       <label>Category:</label>
     <select value={category} onChange={(e)=>setCategory(e.target.value)}>
        <option value="">Select Category</option>
         <option value="Food">Food</option>
        <option value="Travel">Travel</option>
        <option value="Dairy products">Dairy products</option>
        <option value="Shopping">Shopping</option>
        <option vallue="other">Others</option>
      </select><br></br>
    <center> 
    <button type="button" onClick={addexpense}> + ADD EXPENSE </button>
    </center>
    </form>

    <center>
    <div className='total'>
      <h2>Total Spent = ₹{total}💸</h2>
            
    </div>
    </center>

    <div className='all'>
      <br></br>
      <hr></hr>
      <h2>All Expenses</h2>

      <label>Filter:</label> 

      <select value={selectedCategory} onChange={(e)=> setSelectedCategory(e.target.value)}>
        <option value="All">All</option>
        <option value="Food">Food</option>
        <option value="Travel">Travel</option>
        <option value="Dairy products">Dairy products</option>
        <option value="Shopping">Shopping</option>
        <option vallue="other">Others</option>
      </select>
    
      {
      filteredExpense.map((exp) => (
        <div className='head'>
        <h3>💰{exp.title} - ₹ {exp.amount}</h3>
        <div>
       <p>{exp.date} - {exp.category} </p></div>
       </div>
      ))
      }
    
    </div>
  </div>
)
}

export default App;

