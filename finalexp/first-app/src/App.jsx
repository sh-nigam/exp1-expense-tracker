import { useState } from "react";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [filter, setFilter] = useState("All");

  function addExpense(e) {
    e.preventDefault();

    if (title === "" || amount === "" || category === "") {
      return;
    }

    setExpenses([
      ...expenses,
      { title: title, amount: amount, category: category },
    ]);

    setTitle("");
    setAmount("");
    setCategory("");
  }

  function deleteExpense(index) {
    const newExpenses = expenses.filter((item, i) => i !== index);
    setExpenses(newExpenses);
  }

  let shownExpenses = expenses;

  if (filter !== "All") {
    shownExpenses = expenses.filter(
      (item) => item.category === filter
    );
  }

  let total = 0;
  expenses.forEach((item) => {
    total = total + Number(item.amount);
  });

  return (
    <div>
      <h2>Expense Tracker</h2>

      <form onSubmit={addExpense}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Category</option>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Other">Other</option>
        </select>

        <button>Add</button>
      </form>

      <h3>Filter</h3>
      <select onChange={(e) => setFilter(e.target.value)}>
        <option>All</option>
        <option>Food</option>
        <option>Travel</option>
        <option>Other</option>
      </select>

      <h3>Expenses</h3>

      {shownExpenses.length === 0 && <p>No expenses</p>}

      <ul>
        {shownExpenses.map((item, index) => (
          <li key={index}>
            {item.title} - ₹{item.amount} ({item.category})
            <button onClick={() => deleteExpense(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      <h3>Total Spent: ₹{total}</h3>
    </div>
  );
}
export default App;
